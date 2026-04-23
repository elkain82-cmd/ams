package com.ams.infrastructure.file;

import com.ams.global.exception.BusinessException;
import com.ams.global.exception.BaseResponseCode;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

/**
 * 로컬 파일 시스템 프로필 이미지 저장소 구현 (VM 환경용)
 * 
 * dev/prod 환경에서 직접 파일을 저장합니다.
 * local 환경에서는 ProxyProfileImageStorageService가 사용됩니다.
 * 
 * 저장 형식: UUID.webp (원본 파일명 제거)
 * DB 저장 경로: /media/profile/<UUID>.webp
 */
@Slf4j
@Service
@Profile("!local")  // local 환경이 아닐 때만 활성화 (dev, prod 등)
public class LocalProfileImageStorageService implements ProfileImageStorageService {
    
    private final Path profileImageDir;
    private final String mediaBasePath; // /media/profile
    private final ImageValidationService validationService;
    
    public LocalProfileImageStorageService(
            ImageValidationService validationService,
            @Value("${app.upload.profile-dir}") String profileDir,
            @Value("${app.upload.profile-media-path:/media/profile}") String mediaPath) {
        this.validationService = validationService;
        this.profileImageDir = Paths.get(profileDir).toAbsolutePath().normalize();
        this.mediaBasePath = mediaPath;
        
        try {
            Files.createDirectories(this.profileImageDir);
            log.info("Profile image directory initialized: {}", this.profileImageDir);
        } catch (IOException e) {
            throw new RuntimeException("Could not create profile image directory: " + profileDir, e);
        }
    }
    
    @Override
    public String store(MultipartFile file) {
        try {
            // 1. 통합 검증 (확장자/MIME/매직바이트/용량)
            validationService.validate(file);
            
            // 2. 디렉토리 존재 여부 확인 및 생성
            if (!Files.exists(this.profileImageDir)) {
                log.warn("Profile image directory does not exist, creating: {}", this.profileImageDir);
                Files.createDirectories(this.profileImageDir);
            }
            
            // 3. 디렉토리 쓰기 권한 확인
            if (!Files.isWritable(this.profileImageDir)) {
                log.error("Profile image directory is not writable: {}", this.profileImageDir);
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                    "Profile image directory is not writable: " + this.profileImageDir);
            }
            
            // 4. 이미지 재인코딩 (숨겨진 페이로드 제거)
            byte[] sanitizedImage = validationService.reEncode(file);
            String outputExtension = validationService.getOutputExtension();
            
            // 5. UUID.확장자 형식으로 파일명 생성
            String fileName = UUID.randomUUID().toString() + "." + outputExtension;
            Path targetLocation = this.profileImageDir.resolve(fileName);
            
            log.info("Storing profile image to: {}", targetLocation);
            
            // 6. 재인코딩된 이미지 저장
            Files.write(targetLocation, sanitizedImage);
            
            // 7. 파일이 실제로 저장되었는지 확인
            if (!Files.exists(targetLocation)) {
                log.error("File was not saved: {}", targetLocation);
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, "File was not saved");
            }
            
            // 8. DB에 저장할 경로 반환 (nginx가 서빙하는 경로)
            String dbPath = this.mediaBasePath + "/" + fileName;
            log.info("Profile image uploaded successfully: {} -> {} (size: {} bytes)", 
                fileName, dbPath, Files.size(targetLocation));
            return dbPath;
            
        } catch (BusinessException e) {
            throw e;
        } catch (IOException e) {
            log.error("Failed to store profile image to directory: {} (error: {})", 
                this.profileImageDir, e.getMessage(), e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "Failed to store profile image: " + e.getMessage() + " (directory: " + this.profileImageDir + ")");
        }
    }
    
    @Override
    public void delete(String filePath) {
        try {
            log.info("Deleting profile image: {} (directory: {})", filePath, this.profileImageDir);
            
            // filePath는 /media/profile/uuid.webp 형식
            // 실제 파일명만 추출
            String fileName = extractFileName(filePath);
            if (fileName == null) {
                log.warn("Invalid file path format: {}", filePath);
                return; // 예외를 던지지 않고 조용히 처리
            }
            
            Path filePathToDelete = this.profileImageDir.resolve(fileName).normalize();
            log.info("Resolved file path: {}", filePathToDelete);
            
            // 보안: 파일 경로가 프로필 이미지 디렉토리 밖으로 나가는지 확인
            if (!filePathToDelete.startsWith(this.profileImageDir)) {
                log.warn("Invalid file path (path traversal attempt): {} (resolved: {})", filePath, filePathToDelete);
                return; // 예외를 던지지 않고 조용히 처리
            }
            
            // 파일이 실제로 존재하는지 확인
            if (!Files.exists(filePathToDelete)) {
                log.info("Profile image not found for deletion (may have been already deleted): {} (path: {})", filePath, filePathToDelete);
                return; // 예외를 던지지 않고 조용히 처리
            }
            
            boolean deleted = Files.deleteIfExists(filePathToDelete);
            if (deleted) {
                log.info("Profile image deleted successfully: {} (path: {})", filePath, filePathToDelete);
            } else {
                log.info("Profile image deletion attempted but file was already deleted: {} (path: {})", filePath, filePathToDelete);
            }
        } catch (IOException e) {
            // IOException이 발생해도 조용히 처리 (파일이 없거나 권한 문제일 수 있음)
            log.warn("IOException while deleting profile image: {} (error: {}), treating as success", filePath, e.getMessage());
            // 예외를 던지지 않고 조용히 처리하여 항상 성공으로 간주
        }
    }
    
    @Override
    public String getProfileImageDir() {
        return this.profileImageDir.toString();
    }
    
    /**
     * 파일 경로에서 파일명만 추출
     * /media/profile/uuid.webp -> uuid.webp
     */
    private String extractFileName(String filePath) {
        if (filePath == null || filePath.trim().isEmpty()) {
            return null;
        }
        
        // /media/profile/ 제거
        if (filePath.startsWith(this.mediaBasePath + "/")) {
            return filePath.substring(this.mediaBasePath.length() + 1);
        }
        
        // 이미 파일명만 있는 경우
        if (!filePath.contains("/")) {
            return filePath;
        }
        
        // 마지막 / 이후의 파일명 추출
        int lastSlash = filePath.lastIndexOf('/');
        if (lastSlash >= 0 && lastSlash < filePath.length() - 1) {
            return filePath.substring(lastSlash + 1);
        }
        
        return null;
    }
}
