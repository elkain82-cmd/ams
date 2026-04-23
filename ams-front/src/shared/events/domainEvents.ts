/**
 * 도메인 이벤트 버스
 *
 * Why: Write(변경) 성공 시 관련 Read(조회) 훅들이 자동으로 refetch하도록
 * 이벤트 기반 통신 체계를 제공한다.
 *
 * React Query 없이 "invalidate + refetch" 패턴을 구현하기 위한 경량 이벤트 버스.
 */

// 도메인 이벤트 타입 정의
export type DomainEventType =
  | 'ORGANIZATION_TREE_CHANGED'
  | 'DEPARTMENT_MEMBERS_CHANGED'
  | 'EMPLOYEE_CHANGED'
  | 'EMPLOYEES_LIST_CHANGED'
  | 'POSITIONS_CHANGED'
  | 'WORKTYPES_CHANGED'
  | 'DUTIES_CHANGED';

// 이벤트 페이로드 타입
export interface DomainEventPayload {
  ORGANIZATION_TREE_CHANGED: void;
  DEPARTMENT_MEMBERS_CHANGED: { deptId: number };
  EMPLOYEE_CHANGED: { userId: string };
  EMPLOYEES_LIST_CHANGED: void;
  POSITIONS_CHANGED: void;
  WORKTYPES_CHANGED: void;
  DUTIES_CHANGED: void;
}

type Listener<T extends DomainEventType> = (
  payload: DomainEventPayload[T]
) => void;

type ListenerMap = {
  [K in DomainEventType]?: Set<Listener<K>>;
};

// 이벤트 리스너 저장소
const listeners: ListenerMap = {};

/**
 * 이벤트 구독
 *
 * @param event 이벤트 타입
 * @param callback 콜백 함수
 * @returns 구독 해제 함수
 */
export function on<T extends DomainEventType>(
  event: T,
  callback: Listener<T>
): () => void {
  if (!listeners[event]) {
    (listeners as Record<T, Set<Listener<T>>>)[event] = new Set();
  }
  (listeners[event] as Set<Listener<T>>).add(callback);

  // 구독 해제 함수 반환
  return () => {
    (listeners[event] as Set<Listener<T>>)?.delete(callback);
  };
}

/**
 * 이벤트 구독 해제
 */
export function off<T extends DomainEventType>(
  event: T,
  callback: Listener<T>
): void {
  (listeners[event] as Set<Listener<T>>)?.delete(callback);
}

/**
 * 이벤트 발행
 *
 * @param event 이벤트 타입
 * @param payload 이벤트 데이터
 */
export function emit<T extends DomainEventType>(
  event: T,
  ...args: DomainEventPayload[T] extends void ? [] : [DomainEventPayload[T]]
): void {
  const eventListeners = listeners[event] as Set<Listener<T>> | undefined;
  if (!eventListeners) return;

  const payload = args[0] as DomainEventPayload[T];

  eventListeners.forEach((callback) => {
    try {
      callback(payload);
    } catch (error) {
      console.error(`[DomainEvent] Error in listener for ${event}:`, error);
    }
  });
}

/**
 * 모든 리스너 제거 (테스트용)
 */
export function clearAllListeners(): void {
  Object.keys(listeners).forEach((key) => {
    delete listeners[key as DomainEventType];
  });
}

// 편의 함수: 특정 이벤트를 한 번만 수신
export function once<T extends DomainEventType>(
  event: T,
  callback: Listener<T>
): () => void {
  const wrappedCallback: Listener<T> = (payload) => {
    off(event, wrappedCallback);
    callback(payload);
  };
  return on(event, wrappedCallback);
}

export const domainEvents = {
  on,
  off,
  emit,
  once,
  clearAllListeners,
};
