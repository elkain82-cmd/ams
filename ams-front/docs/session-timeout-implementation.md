# 자동 로그아웃 (Session Timeout) 구현 가이드

## 개요

오랫동안 활동이 없을 경우 자동으로 로그인 페이지로 리다이렉트하는 기능을 최신 방식으로 구현했습니다.

## 구현 방식

### 1. 토큰 만료 시간 체크 (`tokenUtils.ts`)

JWT 토큰의 만료 시간을 추출하고 체크하는 유틸리티 함수를 제공합니다.

**주요 함수:**
- `getTokenExpirationTime(token)`: 토큰의 만료 시간 반환 (밀리초)
- `isTokenExpired(token, bufferMs)`: 토큰 만료 여부 확인
- `getTokenTimeRemaining(token)`: 토큰 만료까지 남은 시간 반환 (밀리초)
- `getTokenTimeRemainingInMinutes(token)`: 토큰 만료까지 남은 시간 반환 (분)

**사용 예시:**
```typescript
import { isTokenExpired, getTokenTimeRemaining } from '@shared/utils/tokenUtils';

const token = useAuthStore.getState().accessToken;
if (isTokenExpired(token)) {
  // 토큰이 만료됨
}

const remaining = getTokenTimeRemaining(token); // 밀리초
```

### 2. Idle Timeout 감지 (`useIdleTimeout.ts`)

사용자 활동이 없을 때를 감지하는 커스텀 훅입니다.

**주요 기능:**
- 다양한 이벤트 감지: 마우스, 키보드, 스크롤, 터치 등
- 탭 전환 감지: 다른 탭으로 이동했다가 돌아온 경우 처리
- 경고 시간 설정: Idle 시간 전에 경고 표시 가능
- 메모리 누수 방지: cleanup 함수로 이벤트 리스너 제거

**사용 예시:**
```typescript
useIdleTimeout({
  timeout: 30 * 60 * 1000, // 30분
  warningTime: 5 * 60 * 1000, // 5분 전 경고
  onWarning: () => setShowWarning(true),
  onIdle: () => handleLogout(),
  enabled: !!accessToken
});
```

**감지하는 이벤트:**
- `mousedown`, `mousemove`, `keypress`, `scroll`, `touchstart`, `click`
- `visibilitychange` (탭 전환)

### 3. 세션 만료 경고 모달 (`SessionTimeoutModal.tsx`)

사용자에게 세션 만료 전 경고를 표시하는 모달 컴포넌트입니다.

**기능:**
- 남은 시간 표시 (분:초)
- 세션 연장 버튼
- 로그아웃 버튼

### 4. 세션 관리 프로바이더 (`SessionProvider.tsx`)

전체 세션 관리를 담당하는 프로바이더 컴포넌트입니다.

**주요 기능:**

1. **토큰 만료 감지**
   - 1초마다 토큰 만료 시간 체크
   - 5분 이하 남았을 때 경고 모달 표시
   - 토큰 만료 시 자동 로그아웃

2. **Idle Timeout**
   - 사용자 활동이 30분 없을 때 자동 로그아웃
   - 사용자 활동 감지 시 타이머 자동 리셋

3. **세션 연장**
   - 사용자가 "세션 연장" 버튼 클릭 시 토큰 재발행
   - 재발행 성공 시 타이머 자동 리셋

## 설정

### Idle Timeout 설정

`SessionProvider.tsx`에서 Idle Timeout 시간을 조정할 수 있습니다:

```typescript
const { resetTimer } = useIdleTimeout({
  timeout: 30 * 60 * 1000, // 30분 (기본값)
  warningTime: 5 * 60 * 1000, // 5분 전 경고 (기본값)
  // ...
});
```

### 토큰 만료 경고 시간

`SessionProvider.tsx`에서 토큰 만료 경고 시간을 조정할 수 있습니다:

```typescript
// 5분 이하 남았을 때 경고 표시
if (remainingSeconds <= 300 && remainingSeconds > 0) {
  setShowWarning(true);
}
```

## 동작 흐름

### 정상 케이스
1. 사용자가 로그인
2. `SessionProvider`가 토큰 만료 시간 및 Idle Timeout 모니터링 시작
3. 사용자가 활동 중이면 타이머 자동 리셋
4. 토큰이 만료되기 전에 자동으로 토큰 재발행 (http.ts의 인터셉터)

### 토큰 만료 경고 케이스
1. 토큰 만료까지 5분 이하 남음
2. 경고 모달 표시
3. 사용자가 "세션 연장" 클릭 → 토큰 재발행 → 타이머 리셋
4. 사용자가 "로그아웃" 클릭 → 로그아웃 처리

### Idle Timeout 케이스
1. 사용자 활동이 30분 없음
2. 자동 로그아웃 처리
3. 로그인 페이지로 리다이렉트

### 탭 전환 케이스
1. 사용자가 다른 탭으로 이동
2. 다시 돌아왔을 때 마지막 활동 시간 확인
3. Idle 시간이 지났으면 즉시 로그아웃
4. 아직 시간이 남았으면 타이머 재설정

## 최신 개발 방식 적용

### 1. React Hooks 기반
- 커스텀 훅으로 재사용 가능한 로직 분리
- 메모리 누수 방지를 위한 cleanup 함수

### 2. 이벤트 기반 감지
- 다양한 사용자 활동 이벤트 감지
- Passive 이벤트 리스너 사용으로 성능 최적화

### 3. 사용자 경험 개선
- 경고 모달로 사용자에게 알림
- 세션 연장 옵션 제공
- 남은 시간 실시간 표시

### 4. 보안 강화
- 토큰 만료 시간 정확히 체크
- 탭 전환 시에도 보안 유지
- 자동 로그아웃으로 세션 보안 강화

## 파일 구조

```
ams-front/src/
├── shared/
│   ├── utils/
│   │   └── tokenUtils.ts          # 토큰 만료 시간 체크 유틸리티
│   ├── hooks/
│   │   └── useIdleTimeout.ts      # Idle Timeout 감지 훅
│   └── components/
│       └── SessionTimeoutModal.tsx # 세션 만료 경고 모달
└── app/
    └── providers/
        ├── SessionProvider.tsx    # 세션 관리 프로바이더
        └── index.tsx              # 프로바이더 통합
```

## 테스트

### 수동 테스트

1. **토큰 만료 경고 테스트**
   - 로그인 후 개발자 도구에서 토큰 만료 시간 확인
   - 만료 시간을 임시로 변경하여 경고 모달 확인
   - "세션 연장" 버튼 클릭 시 토큰 재발행 확인

2. **Idle Timeout 테스트**
   - 로그인 후 30분 동안 활동 없음
   - 자동 로그아웃 확인

3. **탭 전환 테스트**
   - 로그인 후 다른 탭으로 이동
   - 30분 후 다시 돌아옴
   - 자동 로그아웃 확인

## 주의사항

1. **토큰 만료 시간과 Idle Timeout의 관계**
   - 토큰 만료 시간이 Idle Timeout보다 짧으면 토큰 만료가 먼저 발생
   - 현재 설정: 토큰 만료 시간 (dev: 1시간, local: 24시간) > Idle Timeout (30분)

2. **토큰 재발행**
   - http.ts의 인터셉터가 401 에러 발생 시 자동으로 토큰 재발행
   - SessionProvider의 세션 연장도 동일한 API 사용

3. **메모리 관리**
   - 모든 이벤트 리스너와 타이머는 cleanup 함수에서 제거
   - 컴포넌트 언마운트 시 자동으로 정리됨

## 향후 개선 사항

1. **설정 가능한 Timeout 시간**
   - 사용자 또는 관리자가 Idle Timeout 시간 설정 가능

2. **다중 탭 동기화**
   - 여러 탭에서 동일한 세션 공유
   - 한 탭에서 로그아웃 시 다른 탭도 자동 로그아웃

3. **활동 감지 정확도 향상**
   - 비디오 재생, 파일 다운로드 등 특수 상황 처리
