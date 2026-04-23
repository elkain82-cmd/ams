package com.ams.infrastructure.file;

import com.ams.global.common.response.ApiResponse;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;

/**
 * 파일 업로드/조회 API Controller
 */
@Slf4j
@Tag(name = "File", description = "파일 업로드/조회 API")
@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
public class FileController {
    
    private final FileStorageService fileStorageService;
    private final ProfileImageStorageService profileImageStorageService;
    
    @Operation(
        summary = "파일 업로드",
        description = "파일을 업로드하고 파일명을 반환합니다."
    )
    @PostMapping("/upload")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadFile(
        @Parameter(description = "업로드할 파일", required = true)
        @RequestParam("file") MultipartFile file
    ) {
        try {
            // 파일 검증
            if (file.isEmpty()) {
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, "File is empty");
            }
            
            // 이미지 파일만 허용
            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, "Only image files are allowed");
            }
            
            // 파일 크기 검증 (10MB)
            if (file.getSize() > 10 * 1024 * 1024) {
                throw new BusinessException(BaseResponseCode.FILE_SIZE_EXCEEDED, "File size must be less than 10MB");
            }
            
            // 파일 저장
            String fileName = fileStorageService.store(file);
            
            Map<String, String> response = new HashMap<>();
            response.put("fileName", fileName);
            response.put("originalFileName", file.getOriginalFilename());
            response.put("contentType", contentType);
            response.put("size", String.valueOf(file.getSize()));
            
            log.info("File uploaded successfully: {}", fileName);
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.of(response, "File uploaded successfully"));
                
        } catch (BusinessException e) {
            throw e;
        } catch (Exception e) {
            log.error("Failed to upload file", e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, "Failed to upload file: " + e.getMessage());
        }
    }
    
    @Operation(
        summary = "파일 조회",
        description = "파일명으로 파일을 조회합니다. 이미지 파일의 경우 브라우저에서 직접 표시할 수 있습니다."
    )
    @GetMapping("/{fileName:.+}")
    public ResponseEntity<Resource> getFile(
        @Parameter(description = "파일명", example = "uuid_filename.jpg")
        @PathVariable String fileName
    ) {
        try {
            // Spring은 자동으로 URL 디코딩을 처리하므로 fileName을 그대로 사용
            log.info("Requested file: {}", fileName);
            
            // 업로드 디렉토리 경로
            Path uploadDir = Paths.get(fileStorageService.getUploadDir()).toAbsolutePath().normalize();
            
            // 파일 경로 생성 및 정규화
            Path filePath = uploadDir.resolve(fileName).normalize();
            
            // 보안: 파일 경로가 업로드 디렉토리 밖으로 나가는지 확인 (Path Traversal 방지)
            if (!filePath.startsWith(uploadDir)) {
                log.warn("Invalid file path (path traversal attempt): {} (resolved: {})", fileName, filePath);
                throw new BusinessException(BaseResponseCode.FILE_NOT_FOUND, "File not found: " + fileName);
            }
            
            // 파일 존재 여부 확인 (Files.exists를 먼저 확인하여 더 안전하게 처리)
            if (!Files.exists(filePath) || !Files.isRegularFile(filePath)) {
                log.warn("File not found: {} (path: {})", fileName, filePath);
                throw new BusinessException(BaseResponseCode.FILE_NOT_FOUND, "File not found: " + fileName);
            }
            
            // 파일 읽기 권한 확인
            if (!Files.isReadable(filePath)) {
                log.warn("File is not readable: {} (path: {})", fileName, filePath);
                throw new BusinessException(BaseResponseCode.FILE_NOT_FOUND, "File not found: " + fileName);
            }
            
            // FileSystemResource 생성 (Windows 경로와 한글 파일명 처리에 더 안전함)
            // UrlResource 대신 FileSystemResource를 사용하여 Path를 직접 처리
            Resource resource = new FileSystemResource(filePath.toFile());
            
            // Resource 존재 및 읽기 가능 여부 확인
            if (!resource.exists() || !resource.isReadable()) {
                log.warn("Resource not accessible: {} (path: {})", fileName, filePath);
                throw new BusinessException(BaseResponseCode.FILE_NOT_FOUND, "File not found: " + fileName);
            }
            
            // Content-Type 결정
            String contentType = determineContentType(fileName);
            
            // Content-Disposition 헤더 생성 (한글 파일명 지원)
            // RFC 5987 형식으로 인코딩하여 한글 파일명 처리
            ContentDisposition contentDisposition = ContentDisposition.inline()
                .filename(fileName, StandardCharsets.UTF_8)
                .build();
            
            return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition.toString())
                .body(resource);
                
        } catch (BusinessException e) {
            throw e;
        } catch (Exception e) {
            log.error("Unexpected error while loading file: {} (error: {})", fileName, e.getMessage(), e);
            throw new BusinessException(BaseResponseCode.FILE_NOT_FOUND, "File not found: " + fileName);
        }
    }
    
    @Operation(
        summary = "파일 삭제",
        description = "파일명으로 파일을 삭제합니다."
    )
    @DeleteMapping("/{fileName:.+}")
    public ResponseEntity<ApiResponse<Void>> deleteFile(
        @Parameter(description = "파일명", example = "uuid_filename.jpg")
        @PathVariable String fileName
    ) {
        try {
            fileStorageService.delete(fileName);
            // 파일이 없어도 200 OK 반환 (이미 삭제되었거나 존재하지 않는 경우도 정상 처리)
            // LocalFileStorageService.delete()에서 파일이 없으면 조용히 처리하므로 항상 성공
            return ResponseEntity.ok(ApiResponse.of((Void) null, "File deleted successfully"));
        } catch (BusinessException e) {
            // BusinessException이 발생한 경우에만 에러 반환 (파일 삭제 중 IOException 등)
            log.warn("File deletion failed: {}", fileName, e);
            throw e;
        } catch (Exception e) {
            log.error("Failed to delete file: {}", fileName, e);
            throw new BusinessException(BaseResponseCode.FILE_NOT_FOUND, "Failed to delete file: " + fileName);
        }
    }
    
    @Operation(
        summary = "프로필 이미지 업로드",
        description = "프로필 이미지를 업로드하고 DB에 저장할 경로(/media/profile/uuid.webp)를 반환합니다."
    )
    @PostMapping("/profile/upload")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadProfileImage(
        @Parameter(description = "업로드할 이미지 파일", required = true)
        @RequestParam("file") MultipartFile file
    ) {
        try {
            // 프로필 이미지 저장 (UUID.webp 형식으로 저장하고 /media/profile/uuid.webp 경로 반환)
            String filePath = profileImageStorageService.store(file);
            
            Map<String, String> response = new HashMap<>();
            response.put("filePath", filePath); // DB에 저장할 경로 (예: /media/profile/uuid.webp)
            response.put("contentType", file.getContentType());
            response.put("size", String.valueOf(file.getSize()));
            
            log.info("Profile image uploaded successfully: {}", filePath);
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.of(response, "Profile image uploaded successfully"));
                
        } catch (BusinessException e) {
            throw e;
        } catch (Exception e) {
            log.error("Failed to upload profile image", e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, "Failed to upload profile image: " + e.getMessage());
        }
    }
    
    @Operation(
        summary = "프로필 이미지 삭제",
        description = "프로필 이미지를 삭제합니다. filePath는 DB에 저장된 경로입니다 (예: /media/profile/uuid.webp)."
    )
    @DeleteMapping("/profile")
    public ResponseEntity<ApiResponse<Void>> deleteProfileImage(
        @Parameter(description = "DB에 저장된 파일 경로", example = "/media/profile/uuid.webp")
        @RequestParam("filePath") String filePath
    ) {
        try {
            log.info("Requested to delete profile image: {}", filePath);
            profileImageStorageService.delete(filePath);
            // 파일이 없어도 200 OK 반환 (이미 삭제되었거나 존재하지 않는 경우도 정상 처리)
            // LocalProfileImageStorageService.delete()에서 파일이 없으면 조용히 처리하므로 항상 성공
            log.info("Profile image deletion completed: {}", filePath);
            return ResponseEntity.ok(ApiResponse.of((Void) null, "Profile image deleted successfully"));
        } catch (BusinessException e) {
            // BusinessException이 발생한 경우에도 파일이 없는 경우일 수 있으므로 200 OK 반환
            log.warn("Profile image deletion encountered issue: {} (error: {}), but returning success", filePath, e.getMessage());
            return ResponseEntity.ok(ApiResponse.of((Void) null, "Profile image deleted successfully"));
        } catch (Exception e) {
            // 예상치 못한 에러도 파일이 없는 경우일 수 있으므로 200 OK 반환
            log.error("Unexpected error while deleting profile image: {} (error: {}), but returning success", filePath, e.getMessage(), e);
            return ResponseEntity.ok(ApiResponse.of((Void) null, "Profile image deleted successfully"));
        }
    }
    
    /**
     * 파일 확장자로 Content-Type 결정
     */
    private String determineContentType(String fileName) {
        String extension = StringUtils.getFilenameExtension(fileName);
        if (extension == null) {
            return MediaType.APPLICATION_OCTET_STREAM_VALUE;
        }
        
        return switch (extension.toLowerCase()) {
            case "jpg", "jpeg" -> MediaType.IMAGE_JPEG_VALUE;
            case "png" -> MediaType.IMAGE_PNG_VALUE;
            case "gif" -> MediaType.IMAGE_GIF_VALUE;
            case "bmp" -> "image/bmp";
            case "webp" -> "image/webp";
            default -> MediaType.APPLICATION_OCTET_STREAM_VALUE;
        };
    }
}
