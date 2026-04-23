package com.ams.infrastructure.file;

import com.ams.global.exception.BusinessException;
import com.ams.global.exception.BaseResponseCode;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

/**
 * 로컬 파일 시스템 저장소 구현
 */
@Slf4j
@Service
public class LocalFileStorageService implements FileStorageService {
    
    private final Path uploadDir;
    
    public LocalFileStorageService(@Value("${file.upload-dir}") String uploadDir) {
        this.uploadDir = Paths.get(uploadDir).toAbsolutePath().normalize();
        
        try {
            Files.createDirectories(this.uploadDir);
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory", e);
        }
    }
    
    @Override
    public String store(MultipartFile file) {
        String originalFileName = StringUtils.cleanPath(file.getOriginalFilename());
        String fileName = UUID.randomUUID().toString() + "_" + originalFileName;
        
        try {
            if (file.isEmpty()) {
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, "File is empty");
            }
            
            if (originalFileName.contains("..")) {
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, "Invalid file path");
            }
            
            Path targetLocation = this.uploadDir.resolve(fileName);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            
            log.info("File uploaded: {}", fileName);
            return fileName;
        } catch (IOException e) {
            log.error("Failed to store file: {}", fileName, e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED);
        }
    }
    
    @Override
    public byte[] load(String fileName) {
        try {
            Path filePath = this.uploadDir.resolve(fileName).normalize();
            return Files.readAllBytes(filePath);
        } catch (IOException e) {
            log.error("Failed to load file: {}", fileName, e);
            throw new BusinessException(BaseResponseCode.FILE_NOT_FOUND);
        }
    }
    
    @Override
    public void delete(String fileName) {
        try {
            Path filePath = this.uploadDir.resolve(fileName).normalize();
            // 파일이 실제로 존재하는지 확인
            if (!Files.exists(filePath)) {
                log.info("File not found for deletion (may have been already deleted or never existed): {}", fileName);
                // 파일이 없어도 예외를 던지지 않음 (이미 삭제되었거나 존재하지 않는 경우)
                // 이는 정상적인 상황일 수 있으므로 조용히 처리
                return;
            }
            
            boolean deleted = Files.deleteIfExists(filePath);
            if (deleted) {
                log.info("File deleted: {}", fileName);
            } else {
                log.info("File deletion attempted but file was already deleted: {}", fileName);
            }
        } catch (IOException e) {
            log.error("Failed to delete file: {}", fileName, e);
            throw new BusinessException(BaseResponseCode.FILE_NOT_FOUND, "Failed to delete file: " + fileName);
        }
    }
    
    @Override
    public String getUploadDir() {
        return this.uploadDir.toString();
    }
}

