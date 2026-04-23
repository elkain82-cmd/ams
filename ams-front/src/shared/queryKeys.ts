/**
 * Query Key 표준 정의
 *
 * Why: React Query 없이도 캐시/이벤트 무효화 대상을 명확히 하기 위해
 * 키를 미리 표준화한다. 향후 React Query 도입 시 그대로 사용 가능.
 */

export const queryKeys = {
  // 조직 트리
  organizationTree: () => ['organizationTree'] as const,

  // 부서 구성원
  departmentMembers: (deptId: number, keyword?: string) =>
    ['departmentMembers', deptId, keyword ?? ''] as const,

  // 임직원 목록
  employees: (keyword?: string, page?: number, size?: number) =>
    ['employees', keyword ?? '', page ?? 0, size ?? 20] as const,

  // 임직원 상세
  employee: (userId: string) => ['employee', userId] as const,

  // 직위
  positions: () => ['positions'] as const,

  // 근로형태
  workTypes: () => ['workTypes'] as const,

  // 직무
  duties: () => ['duties'] as const,
} as const;

export type QueryKey = ReturnType<(typeof queryKeys)[keyof typeof queryKeys]>;
