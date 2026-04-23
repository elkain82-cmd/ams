package com.ams.infrastructure.file;

import org.springframework.web.multipart.MultipartFile;

/**
 * 프로필 이미지 저장소 서비스 인터페이스
 * 프로필 이미지는 별도 경로(/ams/data/uploads/profile)에 저장하고
 * nginx가 /media/profile/ 경로로 정적 서빙합니다.
 */
public interface ProfileImageStorageService {
    
    /**
     * 프로필 이미지 저장
     * @param file 업로드 파일
     * @return 저장된 파일의 상대 경로 (예: /media/profile/uuid.webp)
     */
    String store(MultipartFile file);
    
    /**
     * 프로필 이미지 삭제
     * @param filePath DB에 저장된 파일 경로 (예: /media/profile/uuid.webp)
     */
    void delete(String filePath);
    
    /**
     * 프로필 이미지 저장 디렉토리 경로 반환
     * @return 저장 디렉토리 경로
     */
    String getProfileImageDir();
}
