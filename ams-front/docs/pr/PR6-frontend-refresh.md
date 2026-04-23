# PR6: Frontend Data Refresh & Consistency

## 목표
- "한 화면에서 상태 변경" 후, 같은 브라우저에서 열려있는 다른 화면/패널에서도 **최신 데이터가 보이도록** 갱신 체계 정리
- React Query 마이그레이션 없이 구현
- API 스펙 변경 없음 / 백엔드 변경 없음

## 문제점 (Before)
- 부서 구성원 변경/부서 이동/조직장 지정 등 변경 후
  - 조직도 트리, 부서 멤버 패널, 직원 목록 등에서 **즉시 반영되지 않음**
  - 사용자가 새로고침해야 반영됨
- 원인: 데이터 소스가 "페이지별 로컬 state + 개별 fetch"로 분산
  - 변경 후 어떤 데이터를 다시 가져와야 하는지(invalidate/refetch) 정해져 있지 않음

## 설계 원칙
1. "Write(변경)" 성공 시, 관련된 "Read(조회)"는 반드시 재조회(refetch)
2. "변경 이벤트" 발생 시 관련 훅들이 자동 refetch
3. React Query 도입 금지 (향후 PR로 도입 가능하도록 hook 단위로 정리)
4. 페이지/컴포넌트 최소 수정, 훅 중심 변경

## 범위

### 대상 커스텀 훅 (7개)
| 훅 | 역할 |
|---|---|
| `useOrganizationTree` | 조직 트리 조회/CRUD |
| `useDepartmentMembers` | 부서 구성원 조회/이동 |
| `useEmployees` | 임직원 목록 조회 |
| `useEmployee` | 임직원 상세 조회 |
| `usePositions` | 직위 관리 |
| `useWorkTypes` | 근로형태 관리 |
| `useDuties` | 직무 관리 |

### 신규 파일
| 파일 | 역할 |
|---|---|
| `shared/events/domainEvents.ts` | 도메인 이벤트 버스 |
| `shared/queryKeys.ts` | Query Key 표준 정의 |

## 도메인 이벤트 설계

### 이벤트 타입
```typescript
type DomainEventType =
  | 'ORGANIZATION_TREE_CHANGED'
  | 'DEPARTMENT_MEMBERS_CHANGED'
  | 'EMPLOYEE_CHANGED'
  | 'EMPLOYEES_LIST_CHANGED'
  | 'POSITIONS_CHANGED'
  | 'WORKTYPES_CHANGED'
  | 'DUTIES_CHANGED';
```

### 이벤트 흐름
```
[Write 작업 성공]
    ↓
emit('DEPARTMENT_MEMBERS_CHANGED', { deptId })
    ↓
[구독 중인 훅들이 refetch]
    ↓
[UI 자동 갱신]
```

### 이벤트 → 훅 매핑
| 이벤트 | 영향받는 훅 |
|---|---|
| `ORGANIZATION_TREE_CHANGED` | useOrganizationTree |
| `DEPARTMENT_MEMBERS_CHANGED` | useDepartmentMembers, useOrganizationTree |
| `EMPLOYEE_CHANGED` | useEmployee, useEmployees |
| `EMPLOYEES_LIST_CHANGED` | useEmployees |
| `POSITIONS_CHANGED` | usePositions |
| `WORKTYPES_CHANGED` | useWorkTypes |
| `DUTIES_CHANGED` | useDuties |

## 훅 표준 인터페이스

```typescript
interface StandardHookReturn<T> {
  data: T;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}
```

## 구현 전략

### 1단계: 이벤트 버스 구현
- `domainEvents.ts`: emit/on/off 제공
- 브라우저 내 단일 탭 동기화 우선

### 2단계: 훅 표준화
- 각 훅에 `refetch` 함수 노출
- 이벤트 구독하여 자동 refetch

### 3단계: Write 후 emit 추가
- 변경 API 성공 시 관련 이벤트 emit

## 완료 기준
1. 부서 구성원 이동 후, 조직 트리/멤버 목록 즉시 갱신 ✅
2. 조직장 지정 후, 조직 트리/멤버 패널 즉시 갱신 ✅
3. `npm run build` - 기존 코드베이스 에러 존재 (PR6 범위 외)
4. 기존 기능 동작 유지 ✅

## 적용 완료 (PR6 + Fix-up)
- 도메인 이벤트 버스 구현 (`shared/events/domainEvents.ts`)
- Query Key 표준 정의 (`shared/queryKeys.ts`)
- 7개 훅 표준화 완료:
  - `useOrganizationTree`: refetch + ORGANIZATION_TREE_CHANGED/DEPARTMENT_MEMBERS_CHANGED 구독
  - `useDepartmentMembers`: refetch + DEPARTMENT_MEMBERS_CHANGED/EMPLOYEE_CHANGED 구독
  - `useEmployees`: refetch + EMPLOYEES_LIST_CHANGED/EMPLOYEE_CHANGED 구독
  - `useEmployee`: refetch + EMPLOYEE_CHANGED 구독
  - `usePositions`: refetch + POSITIONS_CHANGED 구독
  - `useWorkTypes`: refetch + WORKTYPES_CHANGED 구독
  - `useDuties`: refetch + DUTIES_CHANGED 구독
- Write 후 emit 추가 완료:
  - 부서 CRUD → ORGANIZATION_TREE_CHANGED (훅에서 처리)
  - 구성원 이동 → DEPARTMENT_MEMBERS_CHANGED (양쪽 부서), EMPLOYEE_CHANGED, EMPLOYEES_LIST_CHANGED (훅에서 처리)
  - 조직장 지정/해제 → DEPARTMENT_MEMBERS_CHANGED, ORGANIZATION_TREE_CHANGED (훅에서 처리)
  - 직위 CRUD → POSITIONS_CHANGED (PositionsPage.tsx에서 처리)
  - 직무 CRUD → DUTIES_CHANGED (PositionsPage.tsx에서 처리)
  - 근로형태 CRUD/기본값 설정 → WORKTYPES_CHANGED (WorkTypesPage.tsx에서 처리)

## 기존 빌드 에러 (PR6 범위 외)
- UI 컴포넌트 모듈 미설치 (embla-carousel-react, recharts, cmdk 등)
- 미사용 import 경고 (unused imports)
- 별도 PR에서 정리 권장

## 커밋 플랜
1. `docs: add PR6 frontend refresh plan`
2. `feat: add queryKeys and domain events bus`
3. `refactor: standardize 7 hooks interface + add refetch`
4. `refactor: hook auto-refetch on domain events`
5. `refactor: emit domain events after write operations`
6. `chore: update PR6 docs with completion status`

## 범위 외
- React Query 도입
- 다른 탭 간 동기화 (BroadcastChannel)
- 서버 push (WebSocket/SSE)
- UI/UX 변경
