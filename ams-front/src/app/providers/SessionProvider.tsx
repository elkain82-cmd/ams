import { ReactNode, useEffect, useState, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@store/useAuthStore';
import { authApi } from '@/features/auth/api/auth.api';
import { useIdleTimeout } from '@shared/hooks/useIdleTimeout';
import { SessionTimeoutModal } from '@shared/components/SessionTimeoutModal';
import { getTokenTimeRemaining, isTokenExpired } from '@shared/utils/tokenUtils';
import axios from 'axios';

interface SessionProviderProps {
  children: ReactNode;
}

/**
 * 세션 관리 프로바이더
 * 
 * Why: 사용자 활동이 없을 때 자동 로그아웃 및 토큰 만료 감지
 * 
 * 기능:
 * 1. Idle Timeout: 사용자 활동이 없을 때 자동 로그아웃
 * 2. 토큰 만료 감지: 토큰 만료 전 경고 및 자동 로그아웃
 * 3. 세션 연장: 사용자가 세션을 연장할 수 있음
 */
export function SessionProvider({ children }: SessionProviderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { accessToken, refreshToken, logout } = useAuthStore();
  const [showWarning, setShowWarning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  
  // 개발 모드에서 모달 강제 표시를 위한 상태
  const [forceShowModal, setForceShowModal] = useState(false);
  
  // 로그인 페이지 여부 확인
  // Why: 로그인 페이지에서는 세션 만료 모달이 불필요하므로 표시하지 않음
  const isLoginPage = location.pathname === '/login';

  /**
   * 로그아웃 처리
   */
  const handleLogout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      logout();
      // 로그아웃 시 마지막 로그인 ID 제거 (보안상 초기화)
      try {
        localStorage.removeItem('lastUserId');
      } catch (error) {
        console.warn('Failed to remove lastUserId:', error);
      }
      navigate('/login');
    }
  }, [logout, navigate]);

  /**
   * 세션 연장 처리
   * Why: 토큰 재발행을 통해 세션 연장
   * 
   * 인터셉터를 타지 않는 별도 axios 인스턴스 사용
   * Why: http 인스턴스의 인터셉터가 실패 시 자동 로그아웃 처리하는 것을 방지
   */
  const handleExtendSession = useCallback(async () => {
    if (!refreshToken) {
      console.warn('No refresh token available for session extension');
      handleLogout();
      return;
    }

    try {
      setShowWarning(false);
      setForceShowModal(false);
      
      // 인터셉터를 타지 않는 별도 axios 인스턴스로 토큰 재발행 시도
      // Why: http 인스턴스의 인터셉터가 실패 시 자동 로그아웃 처리하는 것을 방지
      const response = await axios.post(
        `${(import.meta as any).env?.VITE_API_BASE_URL || '/api'}/auth/refresh`,
        { refreshToken },
        { headers: { 'Content-Type': 'application/json' } }
      );
      
      console.log('Session extension response:', response);
      
      if (response.data?.success && response.data?.data) {
        const { accessToken: newAccessToken, refreshToken: newRefreshToken } = response.data.data;
        
        if (!newAccessToken || !newRefreshToken) {
          console.error('Invalid token response: missing accessToken or refreshToken');
          alert('세션 연장에 실패했습니다. 다시 로그인해주세요.');
          handleLogout();
          return;
        }
        
        useAuthStore.getState().setTokens(newAccessToken, newRefreshToken);
        console.log('Session extended successfully');
        // 세션 연장 성공 시 타이머가 자동으로 리셋됨
      } else {
        // 토큰 재발행 실패 시 로그아웃
        console.error('Session extension failed:', response.data);
        alert('세션 연장에 실패했습니다. 다시 로그인해주세요.');
        handleLogout();
      }
    } catch (error: any) {
      console.error('Failed to extend session:', error);
      console.error('Error details:', {
        message: error?.message,
        response: error?.response?.data,
        status: error?.response?.status
      });
      
      // 네트워크 에러나 기타 에러인 경우 사용자에게 알림
      const errorMessage = error?.response?.data?.message || error?.message || '세션 연장 중 오류가 발생했습니다.';
      alert(`세션 연장 실패: ${errorMessage}`);
      
      // 토큰 만료나 인증 실패인 경우 로그아웃
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        handleLogout();
      }
    }
  }, [refreshToken, handleLogout]);

  /**
   * 토큰 만료 시간 체크 및 경고 표시
   */
  useEffect(() => {
    if (!accessToken) {
      return;
    }

    const checkTokenExpiration = () => {
      // 토큰이 이미 만료되었는지 확인
      if (isTokenExpired(accessToken)) {
        handleLogout();
        return;
      }

      // 남은 시간 계산 (초 단위)
      const remainingMs = getTokenTimeRemaining(accessToken);
      const remainingSeconds = Math.floor(remainingMs / 1000);
      
      setTimeRemaining(remainingSeconds);

      // 5분 이하 남았을 때 경고 표시
      if (remainingSeconds <= 300 && remainingSeconds > 0) {
        setShowWarning(true);
      } else {
        setShowWarning(false);
      }
    };

    // 초기 체크
    checkTokenExpiration();

    // 1초마다 체크
    const interval = setInterval(checkTokenExpiration, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [accessToken, handleLogout]);

  /**
   * Idle Timeout 설정
   * Why: 사용자 활동이 없을 때 자동 로그아웃
   * 
   * 설정:
   * - Idle 시간: 30분
   * - 경고 시간: 5분 전
   */
  const { resetTimer } = useIdleTimeout({
    timeout: 30 * 60 * 1000, // 30분
    warningTime: 5 * 60 * 1000, // 5분 전 경고
    onWarning: () => {
      // Idle 경고는 토큰 만료 경고와 별도로 처리하지 않음
      // (토큰 만료 경고가 더 우선순위가 높음)
    },
    onIdle: () => {
      handleLogout();
    },
    enabled: !!accessToken,
  });

  /**
   * 세션 연장 시 타이머 리셋
   */
  useEffect(() => {
    if (accessToken && !showWarning) {
      resetTimer();
    }
  }, [accessToken, showWarning, resetTimer]);

  /**
   * 로그인 페이지로 이동 시 세션 경고 모달 닫기
   * Why: 로그인 페이지에서는 세션 만료 모달이 불필요하므로 자동으로 닫음
   */
  useEffect(() => {
    if (isLoginPage) {
      setShowWarning(false);
      setForceShowModal(false);
    }
  }, [isLoginPage]);

  /**
   * 개발 모드: 키보드 단축키로 모달 강제 표시
   * Ctrl+Shift+T 또는 Cmd+Shift+T로 모달 표시/숨김
   * Why: 개발 중 모달 UI를 쉽게 확인하기 위해
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Shift+T (Windows/Linux) 또는 Cmd+Shift+T (Mac)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        setForceShowModal((prev) => {
          if (!prev) {
            // 모달을 표시할 때 테스트용 시간 설정 (예: 3분)
            setTimeRemaining(3 * 60);
          }
          return !prev;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      {children}
      {/* 로그인 페이지에서는 세션 만료 모달을 표시하지 않음 */}
      {!isLoginPage && (
        <SessionTimeoutModal
          isOpen={showWarning || forceShowModal}
          timeRemaining={forceShowModal ? timeRemaining : timeRemaining}
          onExtend={() => {
            if (forceShowModal) {
              setForceShowModal(false);
              // 테스트 모드에서도 세션 연장 기능 테스트 가능
              handleExtendSession();
            } else {
              handleExtendSession();
            }
          }}
          onLogout={() => {
            // 강제 모달이든 실제 경고든 모두 실제 로그아웃 실행
            setForceShowModal(false);
            handleLogout();
          }}
        />
      )}
    </>
  );
}
