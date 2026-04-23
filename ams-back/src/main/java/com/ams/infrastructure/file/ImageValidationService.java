package com.ams.infrastructure.file;

import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Arrays;
import java.util.Map;
import java.util.Set;

/**
 * 이미지 검증 및 재인코딩 서비스
 * 
 * 보안 검증 항목:
 * 1. 확장자 화이트리스트 검사
 * 2. MIME Type 검사
 * 3. 매직바이트(파일 헤더) 검증
 * 4. 이미지 재인코딩 (숨겨진 페이로드 제거)
 */
@Slf4j
@Service
public class ImageValidationService {
    
    // 허용된 확장자 (SVG 제외 - 스크립트 삽입 가능)
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
        "jpg", "jpeg", "png", "gif", "webp"
    );
    
    // 허용된 MIME 타입
    private static final Set<String> ALLOWED_MIME_TYPES = Set.of(
        "image/jpeg", "image/png", "image/gif", "image/webp"
    );
    
    // 매직바이트 정의 (파일 시그니처)
    private static final Map<String, byte[][]> MAGIC_BYTES = Map.of(
        "image/jpeg", new byte[][] {
            {(byte) 0xFF, (byte) 0xD8, (byte) 0xFF}
        },
        "image/png", new byte[][] {
            {(byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A}
        },
        "image/gif", new byte[][] {
            {0x47, 0x49, 0x46, 0x38, 0x37, 0x61},  // GIF87a
            {0x47, 0x49, 0x46, 0x38, 0x39, 0x61}   // GIF89a
        },
        "image/webp", new byte[][] {
            {0x52, 0x49, 0x46, 0x46}  // RIFF (WebP 시작)
        }
    );
    
    // 최대 파일 크기 (10MB)
    private static final long MAX_FILE_SIZE = 10 * 1024 * 1024;
    
    /**
     * 이미지 파일 종합 검증
     * 
     * @param file 검증할 파일
     * @throws BusinessException 검증 실패 시
     */
    public void validate(MultipartFile file) {
        // 1. 빈 파일 체크
        if (file == null || file.isEmpty()) {
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, "파일이 비어있습니다.");
        }
        
        // 2. 파일 크기 검증
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new BusinessException(BaseResponseCode.FILE_SIZE_EXCEEDED, 
                "파일 크기는 10MB를 초과할 수 없습니다. (현재: " + formatSize(file.getSize()) + ")");
        }
        
        // 3. 확장자 화이트리스트 검증
        String extension = getExtension(file.getOriginalFilename());
        if (!ALLOWED_EXTENSIONS.contains(extension.toLowerCase())) {
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "허용되지 않은 파일 형식입니다. (허용: jpg, jpeg, png, gif, webp)");
        }
        
        // 4. MIME Type 검증
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_MIME_TYPES.contains(contentType.toLowerCase())) {
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "허용되지 않은 MIME 타입입니다. (현재: " + contentType + ")");
        }
        
        // 5. 확장자와 MIME 타입 일치 검증
        if (!isExtensionMatchingMime(extension, contentType)) {
            log.warn("확장자와 MIME 타입 불일치: extension={}, contentType={}", extension, contentType);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "파일 확장자와 실제 파일 형식이 일치하지 않습니다.");
        }
        
        // 6. 매직바이트 검증
        try {
            if (!validateMagicBytes(file.getInputStream(), contentType)) {
                log.warn("매직바이트 검증 실패: contentType={}", contentType);
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                    "파일 헤더가 올바르지 않습니다. 위변조된 파일일 수 있습니다.");
            }
        } catch (IOException e) {
            log.error("매직바이트 검증 중 IO 오류", e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "파일 검증 중 오류가 발생했습니다.");
        }
        
        log.debug("이미지 검증 통과: filename={}, size={}, contentType={}", 
            file.getOriginalFilename(), formatSize(file.getSize()), contentType);
    }
    
    /**
     * 이미지 재인코딩 (숨겨진 페이로드 제거)
     * 
     * 이미지를 다시 읽고 쓰면서 메타데이터와 숨겨진 데이터를 제거합니다.
     * 
     * @param file 원본 파일
     * @return 재인코딩된 이미지 바이트 배열
     * @throws BusinessException 재인코딩 실패 시
     */
    public byte[] reEncode(MultipartFile file) {
        try {
            // 이미지 읽기
            BufferedImage image = ImageIO.read(file.getInputStream());
            if (image == null) {
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                    "이미지를 읽을 수 없습니다. 손상된 파일일 수 있습니다.");
            }
            
            // WebP로 재인코딩 (항상 webp로 통일)
            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            
            // WebP 지원 여부 확인 (Java 표준 ImageIO는 webp 미지원)
            // PNG로 fallback
            String outputFormat = "png";
            String[] writerFormatNames = ImageIO.getWriterFormatNames();
            for (String format : writerFormatNames) {
                if ("webp".equalsIgnoreCase(format)) {
                    outputFormat = "webp";
                    break;
                }
            }
            
            boolean written = ImageIO.write(image, outputFormat, outputStream);
            if (!written) {
                // PNG로 다시 시도
                outputFormat = "png";
                outputStream.reset();
                written = ImageIO.write(image, outputFormat, outputStream);
                if (!written) {
                    throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                        "이미지 재인코딩에 실패했습니다.");
                }
            }
            
            byte[] result = outputStream.toByteArray();
            log.debug("이미지 재인코딩 완료: 원본={}bytes, 결과={}bytes, format={}", 
                file.getSize(), result.length, outputFormat);
            
            return result;
            
        } catch (IOException e) {
            log.error("이미지 재인코딩 중 오류", e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "이미지 처리 중 오류가 발생했습니다: " + e.getMessage());
        }
    }
    
    /**
     * 이미지 재인코딩 (출력 포맷 지정)
     */
    public byte[] reEncode(MultipartFile file, String outputFormat) {
        try {
            BufferedImage image = ImageIO.read(file.getInputStream());
            if (image == null) {
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                    "이미지를 읽을 수 없습니다.");
            }
            
            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            boolean written = ImageIO.write(image, outputFormat, outputStream);
            
            if (!written) {
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                    "이미지 재인코딩에 실패했습니다. (format: " + outputFormat + ")");
            }
            
            return outputStream.toByteArray();
            
        } catch (IOException e) {
            log.error("이미지 재인코딩 중 오류", e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "이미지 처리 중 오류가 발생했습니다.");
        }
    }
    
    /**
     * 재인코딩 후 출력 포맷에 따른 확장자 반환
     */
    public String getOutputExtension() {
        // WebP 지원 여부 확인
        String[] writerFormatNames = ImageIO.getWriterFormatNames();
        for (String format : writerFormatNames) {
            if ("webp".equalsIgnoreCase(format)) {
                return "webp";
            }
        }
        return "png";  // fallback
    }
    
    // === Private Helper Methods ===
    
    private String getExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return "";
        }
        return filename.substring(filename.lastIndexOf(".") + 1);
    }
    
    private boolean isExtensionMatchingMime(String extension, String mimeType) {
        String ext = extension.toLowerCase();
        String mime = mimeType.toLowerCase();
        
        return switch (ext) {
            case "jpg", "jpeg" -> mime.equals("image/jpeg");
            case "png" -> mime.equals("image/png");
            case "gif" -> mime.equals("image/gif");
            case "webp" -> mime.equals("image/webp");
            default -> false;
        };
    }
    
    private boolean validateMagicBytes(InputStream inputStream, String mimeType) throws IOException {
        byte[][] signatures = MAGIC_BYTES.get(mimeType.toLowerCase());
        if (signatures == null) {
            // 알 수 없는 MIME 타입은 실패로 처리
            return false;
        }
        
        // 가장 긴 시그니처 길이만큼 읽기
        int maxLen = 0;
        for (byte[] sig : signatures) {
            maxLen = Math.max(maxLen, sig.length);
        }
        
        byte[] header = new byte[maxLen];
        int bytesRead = inputStream.read(header);
        
        if (bytesRead < maxLen) {
            // WebP는 RIFF 헤더(4바이트)만 확인하면 되므로 예외 처리
            if (mimeType.equals("image/webp") && bytesRead >= 4) {
                // 계속 진행
            } else {
                return false;
            }
        }
        
        // 시그니처 중 하나와 일치하면 통과
        for (byte[] sig : signatures) {
            if (bytesRead >= sig.length) {
                byte[] headerPrefix = Arrays.copyOf(header, sig.length);
                if (Arrays.equals(headerPrefix, sig)) {
                    return true;
                }
            }
        }
        
        return false;
    }
    
    private String formatSize(long bytes) {
        if (bytes < 1024) {
            return bytes + " B";
        } else if (bytes < 1024 * 1024) {
            return String.format("%.1f KB", bytes / 1024.0);
        } else {
            return String.format("%.1f MB", bytes / (1024.0 * 1024.0));
        }
    }
}
