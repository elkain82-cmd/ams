# 토큰 만료 시 updateUser null 설정 문제 해결 요약

## 문제 확인

세션이나 토큰이 재발행되지 않았을 때 트랜잭션이 발생하면 `updateUser`가 null로 설정되는 문제가 확인되었습니다.

## 원인 분석

1. **토큰 만료 시 인증 실패**
   - `JwtAuthenticationFilter`에서 토큰 검증 실패 시 `SecurityContext`에 `Authentication` 설정되지 않음
   - 일반적으로는 Spring Security의 `authenticated()` 체크에서 401 에러 반환

2. **특수 상황에서 문제 발생**
   - 토큰 재발행 중 동시 요청 발생
   - 토큰이 만료되었지만 아직 완전히 만료되지 않은 상태
   - `UserAuditingListener.@PreUpdate` 실행 시 `getCurrentLoginId()`가 null 반환
   - 결과적으로 `updateUser`가 null로 설정됨

## 해결 방법

### UserAuditingListener 개선

1. **만료된 토큰에서도 loginId 추출 시도**
   - `parseClaims()`는 만료된 토큰도 파싱 가능 (ExpiredJwtException의 Claims 반환)
   - 만료된 토큰에서도 loginId 추출하여 감사 로그 무결성 보장

2. **경고 로그 추가**
   - `loginId` 추출 실패 시 경고 로그 출력
   - 문제 발생 시 즉시 감지 가능

3. **기존 값 유지**
   - `loginId`가 null일 때 기존 `updateUser` 값 유지
   - null로 덮어쓰지 않아 감사 로그 무결성 보장

## 변경된 파일

- `ams-back/src/main/java/com/ams/domain/user/audit/UserAuditingListener.java`

## 테스트 권장사항

1. **토큰 만료 시나리오 테스트**
   - 토큰 만료 후 사용자 정보 수정 요청
   - `updateUser`가 올바르게 설정되는지 확인

2. **토큰 재발행 중 동시 요청 테스트**
   - 토큰 재발행 중 여러 요청 동시 발생
   - 모든 요청이 올바르게 처리되는지 확인

3. **로그 모니터링**
   - 경고 로그 발생 빈도 모니터링
   - 토큰 만료 패턴 분석

## 추가 개선 가능 사항

1. **사전 토큰 갱신**
   - 토큰 만료 전 자동 갱신 (현재는 401 발생 후 갱신)

2. **모니터링 강화**
   - 경고 로그 발생 빈도 모니터링
   - 알림 시스템 연동
