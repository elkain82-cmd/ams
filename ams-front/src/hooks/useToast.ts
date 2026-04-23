import { toast as sonnerToast } from 'sonner';

/**
 * Toast 알림 Hook
 * 
 * 상단에 잠시 나타났다 사라지는 토스트 알림을 표시합니다.
 * 저장/삭제/적용 등 트랜잭션 완료 시 사용합니다.
 * 
 * @example
 * ```tsx
 * const toast = useToast();
 * 
 * // 성공
 * toast.success('저장되었습니다.');
 * 
 * // 에러
 * toast.error('저장에 실패했습니다.');
 * 
 * // 일반 정보
 * toast.info('처리 중입니다.');
 * 
 * // 경고
 * toast.warning('확인이 필요합니다.');
 * ```
 */
export const useToast = () => {
  return {
    /**
     * 성공 토스트
     */
    success: (message: string, description?: string) => {
      sonnerToast.success(message, {
        description,
        duration: 3000,
      });
    },

    /**
     * 에러 토스트
     */
    error: (message: string, description?: string) => {
      sonnerToast.error(message, {
        description,
        duration: 4000,
      });
    },

    /**
     * 정보 토스트
     */
    info: (message: string, description?: string) => {
      sonnerToast.info(message, {
        description,
        duration: 3000,
      });
    },

    /**
     * 경고 토스트
     */
    warning: (message: string, description?: string) => {
      sonnerToast.warning(message, {
        description,
        duration: 3500,
      });
    },

    /**
     * 로딩 토스트
     * Promise를 사용하여 자동으로 성공/실패 메시지 표시
     */
    promise: <T,>(
      promise: Promise<T>,
      messages: {
        loading: string;
        success: string;
        error: string;
      }
    ) => {
      return sonnerToast.promise(promise, messages);
    },
  };
};
