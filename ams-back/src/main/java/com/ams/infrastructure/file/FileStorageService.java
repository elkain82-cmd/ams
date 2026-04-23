package com.ams.infrastructure.file;

import org.springframework.web.multipart.MultipartFile;

/**
 * 파일 저장소 서비스 인터페이스
 */
public interface FileStorageService {
    
    /**
     * 파일 저장
     * @param file 업로드 파일
     * @return 저장된 파일 경로
     */
    String store(MultipartFile file);
    
    /**
     * 파일 로드
     * @param fileName 파일명
     * @return 파일 바이트 배열
     */
    byte[] load(String fileName);
    
    /**
     * 파일 삭제
     * @param fileName 파일명
     */
    void delete(String fileName);
    
    /**
     * 업로드 디렉토리 경로 반환
     * @return 업로드 디렉토리 경로
     */
    String getUploadDir();
}

