import { useEffect, useRef, useCallback } from 'react';

/**
 * 사용자 활동(idle) 감지 훅
 * 
 * Why: 사용자가 일정 시간 동안 활동이 없을 때 콜백을 실행하여 자동 로그아웃 기능 구현
 * 
 * 최신 방식:
 * - 다양한 이벤트 타입 감지 (마우스, 키보드, 스크롤, 터치 등)
 * - 탭 전환 감지 (visibilitychange)
 * - 메모리 누수 방지를 위한 cleanup
 */
interface UseIdleTimeoutOptions {
  /**
   * Idle 시간 (밀리초)
   * 기본값: 30분 (1800000ms)
   */
  timeout?: number;
  
  /**
   * Idle 시간이 지났을 때 실행할 콜백
   */
  onIdle: () => void;
  
  /**
   * Idle 경고를 표시할 시간 (밀리초)
   * 예: timeout이 30분이고 warningTime이 5분이면, 25분 후에 경고 표시
   * 기본값: 5분 (300000ms)
   */
  warningTime?: number;
  
  /**
   * 경고를 표시할 때 실행할 콜백
   */
  onWarning?: () => void;
  
  /**
   * 활성화 여부
   * 기본값: true
   */
  enabled?: boolean;
}

/**
 * 사용자 활동 감지 훅
 * 
 * @example
 * ```tsx
 * useIdleTimeout({
 *   timeout: 30 * 60 * 1000, // 30분
 *   warningTime: 5 * 60 * 1000, // 5분 전 경고
 *   onWarning: () => setShowWarning(true),
 *   onIdle: () => handleLogout(),
 *   enabled: !!accessToken
 * });
 * ```
 */
export function useIdleTimeout({
  timeout = 30 * 60 * 1000, // 기본값: 30분
  onIdle,
  warningTime = 5 * 60 * 1000, // 기본값: 5분
  onWarning,
  enabled = true,
}: UseIdleTimeoutOptions) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const warningTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());
  const onIdleRef = useRef(onIdle);
  const onWarningRef = useRef(onWarning);

  // 콜백 ref 업데이트 (의존성 배열을 피하기 위해)
  useEffect(() => {
    onIdleRef.current = onIdle;
    onWarningRef.current = onWarning;
  }, [onIdle, onWarning]);

  /**
   * 사용자 활동 감지 시 호출
   */
  const resetTimer = useCallback(() => {
    if (!enabled) {
      return;
    }

    const now = Date.now();
    lastActivityRef.current = now;

    // 기존 타이머 클리어
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (warningTimeoutRef.current) {
      clearTimeout(warningTimeoutRef.current);
    }

    // 경고 타이머 설정 (timeout - warningTime 후)
    if (onWarningRef.current && warningTime > 0) {
      const warningDelay = Math.max(0, timeout - warningTime);
      warningTimeoutRef.current = setTimeout(() => {
        onWarningRef.current?.();
      }, warningDelay);
    }

    // Idle 타이머 설정
    timeoutRef.current = setTimeout(() => {
      onIdleRef.current();
    }, timeout);
  }, [timeout, warningTime, enabled]);

  /**
   * 사용자 활동 이벤트 핸들러
   */
  const handleActivity = useCallback(() => {
    resetTimer();
  }, [resetTimer]);

  useEffect(() => {
    if (!enabled) {
      // 비활성화 시 타이머 클리어
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (warningTimeoutRef.current) {
        clearTimeout(warningTimeoutRef.current);
      }
      return;
    }

    // 초기 타이머 설정
    resetTimer();

    // 사용자 활동 이벤트 리스너 등록
    // Why: 다양한 이벤트를 감지하여 사용자 활동을 정확히 파악
    const events: (keyof WindowEventMap)[] = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click',
    ];

    events.forEach((event) => {
      window.addEventListener(event, handleActivity, { passive: true });
    });

    // 탭 전환 감지 (사용자가 다른 탭으로 이동했다가 돌아온 경우)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // 탭이 다시 보일 때 마지막 활동 시간 확인
        const timeSinceLastActivity = Date.now() - lastActivityRef.current;
        if (timeSinceLastActivity >= timeout) {
          // Idle 시간이 지났으면 즉시 로그아웃
          onIdleRef.current();
        } else {
          // 아직 시간이 남았으면 타이머 재설정
          resetTimer();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Cleanup
    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (warningTimeoutRef.current) {
        clearTimeout(warningTimeoutRef.current);
      }
    };
  }, [enabled, handleActivity, resetTimer, timeout]);

  /**
   * 수동으로 타이머 리셋 (외부에서 호출 가능)
   */
  return {
    resetTimer,
  };
}
