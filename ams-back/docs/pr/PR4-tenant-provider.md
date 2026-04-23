# PR4: TenantContext → TenantProvider 리팩터링

## 목표
- application 레이어에서 TenantContext 직접 호출 제거
- TenantProvider 인터페이스를 통해 companyId 획득
- 동작/기능/API 스펙 변경 없이 순수 리팩터링

## 최종 의존 구조
```
UseCase → TenantProvider(interface) → TenantContextTenantProvider(adapter) → TenantContext
```

## 변경 범위

### 신규 파일
| 파일 | 설명 |
|------|------|
| `global/security/tenant/TenantProvider.java` | 테넌트 조회 포트 인터페이스 |
| `global/security/tenant/TenantContextTenantProvider.java` | TenantContext 기반 어댑터 |

### 수정 파일 (UseCase 14개)
- User: FindUsersUseCase, FindUserUseCase, ChangeUserDepartmentUseCase
- Department: FindOrganizationTreeUseCase, FindDepartmentUseCase, FindChildDepartmentsUseCase, FindDepartmentMembersUseCase, CreateDepartmentUseCase, UpdateDepartmentUseCase, MoveDepartmentUseCase, ReorderDepartmentsUseCase, DeleteDepartmentUseCase, SetDepartmentManagerUseCase, RemoveDepartmentManagerUseCase

### 테스트 수정 (6개)
- FindUserUseCaseTest, ChangeUserDepartmentUseCaseTest
- FindOrganizationTreeUseCaseTest, CreateDepartmentUseCaseTest, MoveDepartmentUseCaseTest, DeleteDepartmentUseCaseTest

## 완료 기준
1. `domain/user/application` 및 `domain/department/application` 레이어에서 TenantContext import/use 0건 ✅
2. `./gradlew clean test` 성공 ✅
3. `./gradlew build` 성공 ✅

## 적용 완료 (PR4)
- TenantContext 참조가 user/department 모듈 application 레이어에서 완전 제거됨
- 나머지 도메인(worktype, duty, position)은 별도 PR에서 전환 예정

## Why (설계 이유)
- DIP(의존성 역전 원칙): application 레이어가 인프라(ThreadLocal) 구현에 직접 의존하지 않도록 함
- 테스트 용이성: TenantProvider mock으로 테넌트 컨텍스트 테스트 단순화
- PR3에서 Port/Adapter 패턴 도입한 것과 동일한 원칙 적용
