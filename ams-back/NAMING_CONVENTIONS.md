# 데이터베이스 명명 규칙 정리

## 1. 테이블 ID 컬럼 명명 규칙

### 규칙
- 각 테이블의 Primary Key는 `{TABLE_NAME}_ID` 형식으로 명명
- 다른 테이블에서 참조할 때도 동일한 컬럼명 사용 (일관성 유지)

### 예시
| 테이블명 | PK 컬럼명 | 참조 시 컬럼명 |
|---------|---------|--------------|
| TBL_COMPANY | COMPANY_ID | COMPANY_ID |
| TBL_USER | USER_ID | USER_ID |
| TBL_EMPLOYEE_LEAVE | EMPLOYEE_LEAVE_ID | EMPLOYEE_LEAVE_ID |
| TBL_BATCH_JOB_EXECUTION | BATCH_JOB_EXECUTION_ID | BATCH_JOB_EXECUTION_ID |
| TBL_BATCH_JOB_DETAIL | BATCH_JOB_DETAIL_ID | BATCH_JOB_DETAIL_ID |

### 특수 케이스
- TBL_USER의 경우:
  - PK: `ID` (시퀀스 개념)
  - 로그인 ID: `USER_ID` (VARCHAR, 실제 사용자 식별자)
  - 다른 테이블에서 참조 시: `USER_ID` (PK를 참조)

## 2. 컬럼명 단축 규칙

### 규칙
- 긴 단어는 의미를 유지하면서 단축
- 일반적으로 4-6자 이내로 단축

### 예시
| 원래 | 단축 후 | 설명 |
|------|---------|------|
| attribution_year | attr_year | 귀속 연도 |
| attribution_month | attr_month | 귀속 월 |

## 3. 과거형 금지 규칙

### 규칙
- 동사형 컬럼명은 과거형(-ed) 사용 금지
- 현재형 또는 명사형 사용

### 예시
| 잘못된 예 | 올바른 예 | 설명 |
|----------|----------|------|
| granted_days | grant_days | 부여 일수 |
| used_days | use_days | 사용 일수 |
| carried_days | carry_days | 이월 일수 |

## 4. SQL 스크립트 대문자 규칙

### 규칙
- 모든 SQL 키워드, 테이블명, 컬럼명은 대문자 사용
- 가독성을 위해 일관성 유지

### 예시
```sql
-- 올바른 예
CREATE TABLE TBL_EMPLOYEE_LEAVE (
    EMPLOYEE_LEAVE_ID BIGSERIAL PRIMARY KEY,
    COMPANY_ID BIGINT NOT NULL,
    USER_ID BIGINT NOT NULL
);

-- 잘못된 예
create table tbl_employee_leave (
    id bigserial primary key,
    company_id bigint not null
);
```

## 5. 변경 대상 테이블 및 컬럼 정리

### TBL_EMPLOYEE_LEAVE
| 현재 컬럼명 | 변경 후 | 변경 이유 |
|-----------|--------|----------|
| id | employee_leave_id | 테이블 ID 명명 규칙 |
| employee_id | user_id | TBL_USER 참조 일관성 |
| attribution_year | attr_year | 단축 |
| attribution_month | attr_month | 단축 |
| granted_days | grant_days | 과거형 제거 |
| used_days | use_days | 과거형 제거 |
| carried_days | carry_days | 과거형 제거 |

### TBL_BATCH_JOB_EXECUTION
| 현재 컬럼명 | 변경 후 | 변경 이유 |
|-----------|--------|----------|
| id | batch_job_execution_id | 테이블 ID 명명 규칙 |

### TBL_BATCH_JOB_DETAIL
| 현재 컬럼명 | 변경 후 | 변경 이유 |
|-----------|--------|----------|
| id | batch_job_detail_id | 테이블 ID 명명 규칙 |
| execution_id | batch_job_execution_id | FK 명명 규칙 (참조 테이블_ID) |
| employee_id | user_id | TBL_USER 참조 일관성 |

## 6. 코드 변경 영향 범위

### Java 엔티티 클래스
- `EmployeeLeave.java`: 필드명 및 @Column 어노테이션 변경
- `BatchJobExecution.java`: 필드명 변경
- `BatchJobDetail.java`: 필드명 변경

### Repository 인터페이스
- `EmployeeLeaveRepository.java`: 메서드명의 필드명 변경
- `BatchJobExecutionRepository.java`: 영향 없음
- `BatchJobDetailRepository.java`: 필드명 변경

### Service 클래스
- `LeaveGenerationService.java`: 필드명 변경
- `BatchLogService.java`: 영향 없음

### Batch Job 클래스
- `AnnualLeaveJob.java`: 필드명 변경
- `MonthlyLeaveJob.java`: 필드명 변경
- `LeaveExpirationJob.java`: 필드명 변경

### 테스트 클래스
- `LeaveGenerationServiceTest.java`: 필드명 변경

## 7. 마이그레이션 순서

1. V13__fix_naming_conventions.sql 실행
   - 컬럼명 변경 (RENAME COLUMN)
   - 제약조건 재생성
   - 인덱스 재생성
   - 코멘트 업데이트

2. Java 코드 변경
   - 엔티티 클래스 필드명 및 @Column 변경
   - Repository 메서드명 변경
   - Service 로직 필드명 변경
   - Batch Job 필드명 변경
   - 테스트 코드 변경

3. 빌드 및 테스트
   - 컴파일 확인
   - 단위 테스트 실행
   - 통합 테스트 실행

## 8. 주의사항

1. **데이터 손실 없음**: RENAME COLUMN은 데이터를 보존
2. **다운타임 최소화**: 인덱스 재생성 시 잠시 성능 영향 가능
3. **외부 시스템 연동**: API 응답 필드명 변경 시 프론트엔드 동기화 필요
4. **로깅**: 변경 전후 로그 확인 필수
