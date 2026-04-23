import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@store/useAuthStore';

const http = axios.create({
  baseURL: (import.meta as any).env?.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 토큰 갱신 중인지 여부
let isRefreshing = false;
// 토큰 갱신 대기 중인 요청들
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request interceptor
http.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // FormData인 경우 Content-Type을 자동으로 설정하도록 함 (boundary 포함)
    if (config.data instanceof FormData) {
      // FormData를 사용할 때는 브라우저가 자동으로 Content-Type과 boundary를 설정합니다
      // 명시적으로 설정하면 boundary가 제대로 설정되지 않을 수 있으므로 삭제
      delete config.headers['Content-Type'];
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor with token refresh logic
http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
      skipAuthRedirect?: boolean;
    };

    // 로그인/인증 관련 API는 토큰 재발급 및 리다이렉트를 수행하지 않음
    const isAuthEndpoint =
      originalRequest.url?.includes('/auth/login') ||
      originalRequest.url?.includes('/auth/refresh');
    if (isAuthEndpoint) {
      return Promise.reject(error);
    }

    // 파일 삭제 API의 404 에러는 조용히 처리 (이미 삭제된 파일은 정상적인 상황)
    // file.api.ts에서 이미 처리하지만, 여기서도 조용히 처리하여 콘솔 에러를 방지
    if (error.response?.status === 404 && originalRequest.method === 'DELETE' && originalRequest.url?.includes('/files/')) {
      // 404 에러를 조용히 처리 (이미 삭제된 파일은 정상적인 상황)
      // file.api.ts의 deleteFile에서 이미 처리하지만, 여기서도 조용히 처리
      return Promise.reject(error); // 여전히 reject하지만, file.api.ts에서 catch하여 처리
    }

    // 401 또는 403 에러이고 재시도가 아닌 경우 (토큰 만료 처리)
    if ((error.response?.status === 401 || error.response?.status === 403) && !originalRequest._retry) {
      // 이미 토큰 갱신 중인 경우
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return http(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = useAuthStore.getState().refreshToken;
      
      // refreshToken이 없으면 로그아웃
      if (!refreshToken) {
        useAuthStore.getState().logout();
        isRefreshing = false;
        // 로그인 페이지가 아닐 때만 리다이렉트
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }

      try {
        // 토큰 갱신 요청 (interceptor를 타지 않는 별도 axios 인스턴스 사용)
        const response = await axios.post(
          `${(import.meta as any).env?.VITE_API_BASE_URL || '/api'}/auth/refresh`,
          { refreshToken },
          { headers: { 'Content-Type': 'application/json' } }
        );

        const { accessToken: newAccessToken, refreshToken: newRefreshToken } = response.data.data;
        
        // 새 토큰 저장
        useAuthStore.getState().setTokens(newAccessToken, newRefreshToken);
        
        // 대기 중인 요청들 처리
        processQueue(null, newAccessToken);
        
        // 원래 요청 재시도
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return http(originalRequest);
      } catch (refreshError) {
        // 토큰 갱신 실패 시 로그아웃
        processQueue(refreshError as Error, null);
        useAuthStore.getState().logout();
        // 로그인 페이지가 아니고, 로그인/인증 API가 아닐 때만 리다이렉트
        if (!isAuthEndpoint && window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default http;
