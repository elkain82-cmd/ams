import http from '@/shared/api/http';

export interface LoginRequest {
  userId: string;
  password: string;
  deviceType: 'WEB' | 'MOBILE' | 'TABLET';
}

export interface LoginResponse {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
    id: number;
    userId: string;  // 로그인 ID (API 경로/쿼리용)
    userName: string;
    email: string;
    departmentName?: string | null;
    positionName?: string | null;
  };
  message?: string;
  errorCode?: string;
}

export const authApi = {
  /**
   * 로그인
   */
  login: async (request: LoginRequest): Promise<LoginResponse> => {
    const response = await http.post<LoginResponse>('/auth/login', request);
    return response.data;
  },

  /**
   * 로그아웃
   */
  logout: async (): Promise<void> => {
    await http.post('/auth/logout');
  },

  /**
   * 토큰 갱신
   */
  refresh: async (refreshToken: string): Promise<LoginResponse> => {
    const response = await http.post<LoginResponse>('/auth/refresh', {
      refreshToken,
    });
    return response.data;
  },
};
