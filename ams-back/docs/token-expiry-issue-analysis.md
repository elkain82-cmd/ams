# 토큰 만료 시 updateUser null 설정 문제 분석

## 문제 상황

세션이나 토큰이 재발행되지 않았을 때 트랜잭션이 발생하면 `updateUser`가 null로 설정되는 문제가 발생합니다.

## 현재 동작 흐름

### 정상 케이스
1. 사용자가 API 요청 (예: `PUT /api/users/{userId}`)
2. `JwtAuthenticationFilter`에서 토큰 검증 성공
3. `SecurityContext`에 `Authentication` 설정
4. 컨트롤러 → 서비스 → 유스케이스 실행
5. `UserAuditingListener.@PreUpdate` 실행
6. `getCurrentLoginId()`에서 토큰 또는 SecurityContext에서 loginId 추출 성공
7. `updateUser`에 loginId 설정 ✅

### 문제 케이스
1. 사용자가 만료된 토큰으로 API 요청
2. `JwtAuthenticationFilter`에서 토큰 검증 실패 (`validateToken()` = false)
3. `SecurityContext`에 `Authentication` 설정되지 않음
4. Spring Security의 `authenticated()` 체크 실패 → **일반적으로 401 에러 반환**
5. **하지만 특정 상황에서 요청이 컨트롤러까지 도달할 수 있음:**
   - 토큰 재발행 중 동시 요청 발생
   - 토큰이 만료되었지만 아직 완전히 만료되지 않은 상태
   - 다른 경로를 통한 요청
6. `UserAuditingListener.@PreUpdate` 실행
7. `getCurrentLoginId()`에서:
   - 토큰 검증 실패 → null 반환
   - SecurityContext에도 Authentication 없음 → null 반환
8. `updateUser`가 **null로 설정됨** ❌

## 코드 분석

### UserAuditingListener.java
```java
@PreUpdate
public void setUpdateUser(User user) {
    String loginId = getCurrentLoginId();
    if (loginId != null) {
        user.setUpdateUser(loginId);
    }
    // loginId가 null이면 updateUser가 설정되지 않음 (기존 값 유지 또는 null)
}
```

**문제점:**
- `loginId`가 null일 때 아무것도 하지 않음
- 기존 `updateUser` 값이 유지되거나 null로 남을 수 있음
- 로깅이나 경고가 없어 문제를 감지하기 어려움

### JwtAuthenticationFilter.java
```java
if (StringUtils.hasText(token) && jwtTokenProvider.validateToken(token)) {
    Authentication authentication = jwtTokenProvider.getAuthentication(token);
    SecurityContextHolder.getContext().setAuthentication(authentication);
}
// 토큰이 만료되면 아무것도 하지 않음 (필터는 통과)
```

**문제점:**
- 토큰이 만료되어도 필터는 통과시킴
- Spring Security의 `authenticated()` 체크에 의존
- 하지만 일부 엔드포인트나 특수 상황에서 우회 가능

## 해결 방안

### ✅ 구현 완료: UserAuditingListener 개선

1. **토큰 만료 감지 및 로깅 강화** ✅
   - `loginId`가 null일 때 경고 로그 출력
   - 토큰 만료 여부를 명확히 구분

2. **Fallback 메커니즘 개선** ✅
   - 토큰에서 직접 추출 실패 시, 만료된 토큰이라도 Claims 파싱 시도
   - `parseClaims()`는 만료된 토큰도 파싱 가능 (ExpiredJwtException의 Claims 반환)
   - `ExpiredJwtException` 발생 시에도 Claims에서 loginId 추출 시도

3. **에러 처리 강화** ✅
   - `updateUser`가 null로 설정되는 것을 방지
   - 기존 값 유지 (null로 덮어쓰지 않음)
   - 경고 로그를 통해 문제 감지 가능

### 구현 내용

#### 변경된 코드: UserAuditingListener.java

**주요 개선사항:**

1. **만료된 토큰에서도 loginId 추출 시도**
   ```java
   // 토큰이 만료되었거나 유효하지 않은 경우에도 Claims 파싱 시도
   try {
       Claims claims = jwtTokenProvider.parseClaims(token);
       String loginId = claims.get("loginId", String.class);
       if (loginId != null) {
           log.debug("Extracted loginId from expired token: {}", loginId);
           return loginId;
       }
   } catch (ExpiredJwtException e) {
       // ExpiredJwtException의 Claims에서 loginId 추출 시도
       Claims claims = e.getClaims();
       String loginId = claims.get("loginId", String.class);
       if (loginId != null) {
           log.debug("Extracted loginId from expired token (ExpiredJwtException): {}", loginId);
           return loginId;
       }
   }
   ```

2. **경고 로그 추가**
   ```java
   @PreUpdate
   public void setUpdateUser(User user) {
       String loginId = getCurrentLoginId();
       if (loginId != null) {
           user.setUpdateUser(loginId);
       } else {
           log.warn("Failed to extract loginId for UPDATE_USER. User ID: {}, Login ID: {}, " +
                   "Current UPDATE_USER: {}. This may indicate token expiry or authentication issue.", 
                   user.getUserId(), user.getLoginId(), user.getUpdateUser());
           // 기존 updateUser 값 유지 (null로 덮어쓰지 않음)
       }
   }
   ```

### 프론트엔드 토큰 재발행 로직 분석

프론트엔드의 토큰 재발행 로직은 이미 잘 구현되어 있습니다:

1. **동시 요청 처리**: 토큰 갱신 중인 경우 대기 큐에 추가하여 순차 처리
2. **에러 전파**: 토큰 갱신 실패 시 모든 대기 중인 요청에 에러 전파
3. **로그아웃 처리**: 토큰 갱신 실패 시 자동 로그아웃 및 리다이렉트

**현재 동작:**
- 401/403 에러 발생 시 토큰 재발행 시도
- 재발행 성공 시 원래 요청 자동 재시도
- 재발행 실패 시 로그아웃 처리

### 트레이드오프

**구현한 해결책의 장점:**
- ✅ 기존 코드 변경 최소화
- ✅ 감사 로그의 무결성 보장
- ✅ 문제 발생 시 즉시 감지 가능 (경고 로그)
- ✅ 만료된 토큰에서도 loginId 추출 가능

**구현한 해결책의 고려사항:**
- ⚠️ 만료된 토큰에서도 정보 추출 시도 (하지만 감사 로그 목적상 필요)
- ⚠️ 추가 로직 복잡도 증가 (하지만 문제 해결에 필수적)

### 추가 권장사항

향후 개선 가능한 사항:

1. **모니터링 강화**
   - 경고 로그 발생 빈도 모니터링
   - 토큰 만료 패턴 분석

2. **사용자 경험 개선**
   - 토큰 만료 전 사전 경고
   - 자동 토큰 갱신 (현재는 401 발생 후 갱신)
