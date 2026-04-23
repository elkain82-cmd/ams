import { useEffect, useState } from 'react';

interface SessionTimeoutModalProps {
  /**
   * 모달 표시 여부
   */
  isOpen: boolean;
  
  /**
   * 남은 시간 (초)
   */
  timeRemaining: number;
  
  /**
   * 세션 연장 핸들러
   */
  onExtend: () => void;
  
  /**
   * 로그아웃 핸들러
   */
  onLogout: () => void;
}

/**
 * 세션 만료 경고 모달 컴포넌트
 * 
 * Why: 사용자에게 세션 만료 전 경고를 표시하고, 세션 연장 또는 로그아웃 선택 가능
 */
export function SessionTimeoutModal({
  isOpen,
  timeRemaining,
  onExtend,
  onLogout,
}: SessionTimeoutModalProps) {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const mins = Math.floor(timeRemaining / 60);
      const secs = timeRemaining % 60;
      setMinutes(mins);
      setSeconds(secs);
    }
  }, [isOpen, timeRemaining]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4 border border-gray-200">
        <div className="flex items-center justify-center mb-4">
          <div className="rounded-full bg-red-100 p-3">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
          세션이 곧 만료됩니다
        </h2>

        <p className="text-gray-600 text-center mb-4">
          보안을 위해 {minutes}분 {seconds}초 후에 자동로그아웃 됩니다.
        </p>

        <div className="flex gap-3 mt-6">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onLogout();
            }}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-medium border border-gray-300 cursor-pointer"
          >
            로그아웃
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onExtend();
            }}
            className="flex-1 px-4 py-2.5 text-white bg-[#2A4B9B] rounded-lg hover:bg-[#1e3a7a] active:bg-[#152d5c] transition-colors font-semibold shadow-lg border-2 border-[#1e3a7a] cursor-pointer"
            style={{ 
              backgroundColor: '#2A4B9B',
              borderColor: '#1e3a7a'
            }}
          >
            세션 연장
          </button>
        </div>
      </div>
    </div>
  );
}
