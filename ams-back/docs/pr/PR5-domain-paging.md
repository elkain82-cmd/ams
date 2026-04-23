# PR5: Remove Spring Data Page/Pageable from application layer (Domain paging)

## 목표
- `domain/*/application` 레이어에서 `Page`, `Pageable`(Spring Data 타입) 직접/간접 사용 제거
- Port 경계에서 Spring Data 타입 격리: `UseCase → Port → Adapter → JpaRepository`
- API 스펙/응답(`PageResponse`) 변화 없이 내부 구현만 교체

## 범위
- ✅ **User 페이징 경로**: `FindUsersUseCase` + `UserQueryPort` + `UserQueryAdapter` + `UserService`
- ❌ **Department 모듈**: 현재 `Page`/`Pageable` 노출 없음 → PR5 범위 제외

## 제약
1. 동작 동일(기능 변경 금지)
2. API 스펙 변경 금지
3. Controller 변경 금지
4. TenantProvider 패턴 현상 유지(PR4 결과 유지)
5. DTO/응답 포맷 변경 금지(`PageResponse` 유지)

## 설계

### Domain Paging Types

| 타입 | 설명 |
|------|------|
| `PageQuery` | page(0-based), size, sort(optional) |
| `PagedResult<T>` | content, pageNumber, pageSize, totalElements, totalPages |

### 변환 책임

```
Controller(Pageable 유지) → Service(PageQuery 변환) → UseCase(PageQuery/PagedResult) → Port → Adapter(Pageable/Page 사용) → JpaRepository
```

- **Controller**: 기존처럼 `Pageable`을 사용(변경 금지)
- **Service**: `Pageable` → `PageQuery` 변환 후 UseCase 호출
- **Adapter**: `PageQuery` → `Pageable` 생성 후 Repository 호출
- **Adapter**: `Page<User>` → `PagedResult<User>` 변환

### 변경 대상

| 파일 | 변경 내용 |
|------|----------|
| `UserQueryPort` | `Page<User>`, `Pageable` 제거 → `PagedResult<User>`, `PageQuery` |
| `FindUsersUseCase` | `execute(keyword, Pageable)` 제거 → `execute(keyword, PageQuery)` |
| `UserService` | controller 입력 `Pageable`을 `PageQuery`로 변환 후 UseCase 위임 |
| `UserQueryAdapter` | `PageQuery↔Pageable`, `Page↔PagedResult` 변환 |

## 신규 파일

| 파일 | 위치 | 설명 |
|------|------|------|
| `PageQuery.java` | `global/common/paging/` | 도메인 페이징 요청 타입 |
| `PagedResult.java` | `global/common/paging/` | 도메인 페이징 결과 타입 |

## 완료 기준
1. `domain/*/application` 및 `domain/*/port`에서 `Page`, `Pageable` import/use **0건** ✅
2. `./gradlew clean test` 성공 ✅
3. `./gradlew build` 성공 ✅

## 적용 완료 (PR5)
- `FindUsersUseCase`: Page/Pageable 제거 → PageQuery/PagedResult 사용
- `UserQueryPort`: Page/Pageable 제거 → PagedResult/PageQuery 사용
- `UserQueryAdapter`: PageQuery↔Pageable, Page↔PagedResult 변환 담당
- `UserService`: Controller의 Pageable → PageQuery 변환 후 UseCase 위임

## Why (설계 이유)
- **DIP(의존성 역전 원칙)**: application 레이어가 Spring Data 구현에 직접 의존하지 않도록 함
- **PR3 Port/Adapter 패턴 완성**: PR3에서 Repository를 격리했으나, Page/Pageable이 여전히 노출되어 있었음
- **테스트 용이성**: 도메인 타입만으로 UseCase 테스트 가능
