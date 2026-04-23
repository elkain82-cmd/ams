# 기준근무시간(월별) DB 스키마 설계

## 1. 목적

전사근무관리 > **기준근무시간** 탭에서 설정하는 **월별 소정/연장 근무시간 기준**을 저장한다.  
연장근무신청·근무계획수정·휴무일근무신청 등에서 “이 달 기준 소정/연장”과 계획/실적을 **비교·표시**할 때 조회한다.

## 2. 요구사항 정리

| 항목 | UI 컬럼 | 저장 여부 | 비고 |
|------|---------|-----------|------|
| 연도 | (탭 상단 선택) | 조회 키 | 연도별 12개월 조회/저장 |
| 월 | 월 | 조회 키 | 1~12 |
| 근무일수 | 근무일수 | 선택 | 표시/참고용, 달력 기반 계산 가능 |
| 8시간/일 | 8시간/일 | 저장 안 함 | 근무일수×8 표시용 |
| 소정 | 소정 | **저장** | 월 기준 소정 근무시간(시간) |
| 연장 | 연장 | **저장** | 월 기준 연장 근무시간(시간) |
| 총 근무시간 | 총 근무시간 | 저장 안 함 | 소정+연장 계산 |
| 비고 | 비고 | **저장** | 자유 텍스트 |

## 3. 테이블 설계

### 3.1 테이블명

- **TBL_MONTH_STD_HR** (월별 기준근무시간)

### 3.2 컬럼

| 컬럼명 | 타입 | NULL | 기본값 | 설명 |
|--------|------|------|--------|------|
| MONTH_ID | BIGSERIAL | N | - | PK |
| COMPANY_ID | BIGINT | N | - | 회사 ID (FK → TBL_COMPANY) |
| STD_HR_YEAR | INTEGER | N | - | 연도 |
| STD_HR_MONTH | SMALLINT | N | - | 월 (1~12) |
| WORK_DAY_CNT | INTEGER | Y | - | 근무일수 (참고용) |
| STD_HR | NUMERIC(5,2) | N | - | 소정 근무시간(시간) |
| OT_HR | NUMERIC(5,2) | N | 0 | 연장 근무시간(시간) |
| REMARKS | VARCHAR(500) | Y | - | 비고 |
| SAVE_DATE | TIMESTAMPTZ | N | NOW() | 생성일시 |
| SAVE_USER | VARCHAR(20) | Y | - | 생성자 로그인ID |
| UPDATE_DATE | TIMESTAMPTZ | Y | - | 수정일시 |
| UPDATE_USER | VARCHAR(20) | Y | - | 수정자 로그인ID |

### 3.3 제약

- **UNIQUE (COMPANY_ID, STD_HR_YEAR, STD_HR_MONTH)**  
  회사·연도·월 조합당 1건만 존재.
- **CHECK (STD_HR_MONTH BETWEEN 1 AND 12)**  
  월 범위 제한.
- **CHECK (STD_HR >= 0 AND OT_HR >= 0)**  
  소정/연장 시간은 0 이상 (필요 시 적용).

### 3.4 인덱스

- 조회: `(COMPANY_ID, STD_HR_YEAR)` 또는 `(COMPANY_ID, STD_HR_YEAR, STD_HR_MONTH)`  
  연도별 12건 조회가 주 사용 패턴이므로 **idx_month_std_hr_company_year** 권장.

## 4. ER 관계

- **TBL_COMPANY** 1 : N **TBL_MONTH_STD_HR**  
  한 회사에 연도·월별로 여러 행(연도당 최대 12건).

## 5. 활용

- **저장**: 전사근무관리 > 기준근무시간 탭에서 연도 선택 후 12개월 소정/연장/비고(및 선택 시 근무일수) 입력 → 회사·연도·월별로 UPSERT.
- **조회**: 연장근무신청/근무계획수정/휴무일근무신청 등에서 “해당 월 기준” 조회 시 `COMPANY_ID`, `STD_HR_YEAR`, `STD_HR_MONTH`로 1건 조회.

## 6. 문서 이력

- 최초 작성: 기준근무시간 탭 DB 스키마 설계 (TBL_MONTH_STD_HR).
