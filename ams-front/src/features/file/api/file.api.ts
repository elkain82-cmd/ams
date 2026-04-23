import http from '@/shared/api/http';

export interface FileUploadResponse {
  fileName: string;
  originalFileName: string;
  contentType: string;
  size: string;
}

export interface ProfileImageUploadResponse {
  filePath: string; // DB에 저장할 경로 (예: /media/profile/uuid.webp)
  contentType: string;
  size: string;
}

/**
 * 미디어 서버 URL (프로필 이미지 조회용)
 * 
 * 프로필 이미지는 VM의 nginx가 정적 서빙합니다.
 * - 로컬 개발: https://amsdev.hyds.kr
 * - 개발/운영: 같은 도메인 (빈 문자열)
 */
const MEDIA_BASE_URL = (import.meta as any).env?.VITE_MEDIA_BASE_URL || 'https://amsdev.hyds.kr';

export const fileApi = {
  /**
   * 파일 업로드 (일반 파일용)
   * @param file 업로드할 파일
   * @returns 업로드된 파일 정보
   */
  uploadFile: async (file: File): Promise<FileUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await http.post<{ success: boolean; data: FileUploadResponse }>(
      '/files/upload',
      formData
    );

    return response.data.data;
  },

  /**
   * 프로필 이미지 업로드
   * 
   * 현재 백엔드로 요청합니다.
   * - 로컬 환경: 로컬 백엔드가 검증 후 VM으로 프록시
   * - 개발/운영 환경: 백엔드가 직접 저장
   * 
   * @param file 업로드할 이미지 파일
   * @returns 업로드된 프로필 이미지 정보 (filePath는 DB에 저장할 경로)
   */
  uploadProfileImage: async (file: File): Promise<ProfileImageUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    // 현재 백엔드로 요청 (환경에 따라 프록시 또는 직접 저장)
    const response = await http.post<{ success: boolean; data: ProfileImageUploadResponse }>(
      '/files/profile/upload',
      formData
    );

    return response.data.data;
  },

  /**
   * 파일 URL 생성 (일반 파일용)
   * @param fileName 파일명
   * @returns 파일 URL
   */
  getFileUrl: (fileName: string | null | undefined): string | null => {
    if (!fileName) {
      return null;
    }
    
    // 이미 전체 URL인 경우 그대로 반환
    if (fileName.startsWith('http://') || fileName.startsWith('https://')) {
      return fileName;
    }
    
    // 파일명만 있는 경우 API URL 생성
    // 파일명에 한글이나 특수문자가 포함될 수 있으므로 URL 인코딩
    const baseURL = (import.meta as any).env?.VITE_API_BASE_URL || '/api';
    const encodedFileName = encodeURIComponent(fileName);
    return `${baseURL}/files/${encodedFileName}`;
  },

  /**
   * 프로필 이미지 URL 생성
   * 
   * nginx가 정적 서빙하는 경로를 반환합니다.
   * 
   * @param filePath DB에 저장된 파일 경로 (예: /media/profile/uuid.webp)
   * @returns 프로필 이미지 URL (nginx가 정적 서빙하는 경로)
   */
  getProfileImageUrl: (filePath: string | null | undefined): string | null => {
    if (!filePath) {
      return null;
    }
    
    // 이미 전체 URL인 경우 그대로 반환
    if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
      return filePath;
    }
    
    // /media/profile/uuid.webp 형식인 경우
    if (filePath.startsWith('/media/')) {
      // 미디어 베이스 URL 사용 (VM의 nginx가 서빙)
      return `${MEDIA_BASE_URL}${filePath}`;
    }
    
    // 기존 형식 (파일명만 있는 경우) - 하위 호환성
    // 이 경우는 일반 파일 API를 사용
    return fileApi.getFileUrl(filePath);
  },

  /**
   * 파일 삭제 (일반 파일용)
   * @param fileName 파일명
   * @returns 삭제 성공 여부 (404 에러는 false 반환, 다른 에러는 throw)
   */
  deleteFile: async (fileName: string): Promise<boolean> => {
    try {
      // 파일명에 한글이나 특수문자가 포함될 수 있으므로 URL 인코딩
      const encodedFileName = encodeURIComponent(fileName);
      await http.delete<{ success: boolean }>(`/files/${encodedFileName}`);
      return true;
    } catch (error: any) {
      // 404 에러는 이미 삭제된 파일이므로 정상 처리로 간주 (콘솔 에러 방지)
      if (error.response?.status === 404) {
        // 조용히 처리 (이미 삭제된 파일은 정상적인 상황)
        return false;
      }
      // 다른 에러는 다시 throw
      console.error('Failed to delete file:', fileName, error);
      throw error;
    }
  },

  /**
   * 프로필 이미지 삭제
   * 
   * 현재 백엔드로 요청합니다.
   * - 로컬 환경: 로컬 백엔드가 VM으로 프록시
   * - 개발/운영 환경: 백엔드가 직접 삭제
   * 
   * @param filePath DB에 저장된 파일 경로 (예: /media/profile/uuid.webp)
   * @returns 삭제 성공 여부 (404 에러는 false 반환, 다른 에러는 throw)
   */
  deleteProfileImage: async (filePath: string): Promise<boolean> => {
    try {
      // 현재 백엔드로 요청 (환경에 따라 프록시 또는 직접 삭제)
      await http.delete<{ success: boolean }>(`/files/profile?filePath=${encodeURIComponent(filePath)}`);
      return true;
    } catch (error: any) {
      // 404 에러는 이미 삭제된 파일이므로 정상 처리로 간주 (콘솔 에러 방지)
      if (error.response?.status === 404) {
        // 조용히 처리 (이미 삭제된 파일은 정상적인 상황)
        return false;
      }
      // 다른 에러는 다시 throw
      console.error('Failed to delete profile image:', filePath, error);
      throw error;
    }
  },
};
