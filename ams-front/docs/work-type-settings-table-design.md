# 근로형태 상세 설정 테이블 설계 분석

> 목적: 근로형태 추가/수정 화면에서 **저장되지 않는** 설정들(근무시간 산정, 연장근무, 초과근무 알림, 개인근무계획 허용 등)을 어떤 테이블로 설계할지 분석. 개발은 후순위.

---

## 0. 설계 기준: 구분(CATEGORY)에 따른 컬럼 사용

**근로형태명(WORK_TYP_NM)이 아니라, 구분(CATEGORY)에 따라 설계됩니다.**

- 화면에서 **구분** 라디오: **주간 반복형 정규 근무 / 선택적 근로시간제 / 교대 근무 / 근무시간관리 대상 제외** 4종. 순서는 위 순서.  
  → DB `TBL_WORK_TYPE.CATEGORY` 값은 아래 코드표 기준.
- **한 근로형태** = TBL_WORK_TYPE 한 행 (예: 근로형태명 "정규직", 구분 "주간 반복형").
- **정책 테이블(TBL_WORK_TYPE_POLICY)** 은 근로형태 1개당 1행이지만, **어떤 컬럼을 채우고 사용할지는 그 행의 구분(CATEGORY)** 에 따라 다릅니다.

즉, **구분에 따라 들어가는 컬럼이 다르게** 구현 가능하며, 아래처럼 같은 테이블에 모든 컬럼을 두고 **구분별로 의미 있는 컬럼만 저장/조회**하면 됩니다.

| 구분 (화면) | CATEGORY 코드 | 사용하는 정책 컬럼 |
|-------------|----------------|---------------------|
| 주간 반복형 정규 근무 | WEEKLY | WK_DAY_RULE_JS, CALC_* 4개, DEP_UNCHK_*, OT_*, PLAN_PERS_YN 등 |
| 선택적 근로시간제 | FLEX | FLEX_DAY_TYP_JS, FLEX_MIN_HR/FLEX_MAX_HR, DEP_UNCHK_*, OT_*, PLAN_PERS_YN 등 |
| 교대 근무 | SHIFT | 근무시간 설정, 퇴근미체크, 연장근무, 초과근무 알림, 개인근무계획 (WEEKLY와 동일 정책 컬럼) |
| 근무시간관리 대상 제외 | NO_MGMT | (별도 설정 없음 → 정책 행만 있거나 최소 컬럼만) |

**TBL_WORK_TYPE.CATEGORY 코드 (DB 저장값, 노출 순서)**

| 순서 | 코드 | 의미 (화면 표시용) |
|------|------|---------------------|
| 1 | WEEKLY | 주간 반복형 정규 근무 |
| 2 | FLEX | 선택적 근로시간제 |
| 3 | SHIFT | 교대 근무 |
| 4 | NO_MGMT | 근무시간관리 대상 제외 |

※ 기존 데이터(WEEKLY / FLEXIBLE / EXCLUDED 등)는 사용자가 이미 수정 완료한 상태임.

### 기준 근무시간(STD_WORK_HR)에 대해

- **근로형태별로 “표준 기준 근무시간”을 가져가는 것**이 이미 `TBL_WORK_TYPE.STD_WORK_HR` 컬럼으로 설계되어 있음 (예: 정규직 8시간, 연차 1일 차감 시 사용).
- **아직 구현되지 않은 부분**은, 추가/수정 폼에서 이 **기준시간을 넣는 입력 UI**임. 컬럼은 존재하므로, 폼에 “기준 근무시간” 필드를 넣어 저장만 하면 됨.

---

## 1. 현재 상태

### 1.1 이미 저장되는 항목 (TBL_WORK_TYPE)

| 컬럼 | 설명 |
|------|------|
| WORK_TYP_ID | PK |
| COMPANY_ID | 회사 |
| WORK_TYP_NM | 근로형태명 |
| WORK_TYP_CD | 코드 |
| CATEGORY | 구분 코드: WEEKLY / FLEX / SHIFT / NO_MGMT (4종). 코드표는 본문 0절 참고. |
| WORK_TYP_DESC | 설명 |
| STD_WORK_HR | 1일 기준 근무시간 (연차 차감용). 근로형태별 표준 기준 근무시간 → **입력 UI는 아직 미구현** |
| IS_DEFAULT | 기본 여부 |
| IS_ACTIVE | 사용 여부 |
| SORT_ORD | 정렬 순서 |

### 1.2 화면에는 있으나 저장되지 않는 항목 (구분별)

아래는 **WorkTypesPage** UI 기준으로, 카테고리(WEEKLY / FLEX / SHIFT / NO_MGMT)별로 나눈 저장 대상 후보다.

---

## 2. 저장 대상 후보 (화면 기준)

### 2.1 WEEKLY (주간 반복형 정규 근무)

| 화면 블록 | 항목 | 타입 | 비고 |
|-----------|------|------|------|
| 근무일별 근무시간 설정 | 월~일별 적용 규칙 | 월~일 → 값 | 요일별로 **일일근무규칙 ID** 또는 **휴무일/휴일** 코드. 7개 값. |
| 근무시간 설정 | 당일 출근해도 정해진 출근시간부터 근무시간 산정 | BOOLEAN | |
| 근무시간 설정 | 지각해도 정해진 출근시간부터 근무시간 산정 | BOOLEAN | |
| 근무시간 설정 | 당일 퇴근해도 정해진 퇴근시간으로 근무시간 산정 | BOOLEAN | |
| 근무시간 설정 | 늦게 퇴근해도 정해진 퇴근시간으로 근무시간 산정 | BOOLEAN | |
| 퇴근미체크 처리 | 처리 방식 | CODE | planned-no-mark / planned-mark / no-show |
| 퇴근미체크 처리 | (planned-no-mark 시) 소정근무시간 기준으로 퇴근 | BOOLEAN | |
| 퇴근미체크 처리 | (planned-mark 시) 소정근무시간 기준으로 퇴근 | BOOLEAN | |
| 연장근무 설정 | 연장근무 신청 및 승인 필요 | BOOLEAN | |
| 연장근무 설정 | 신청/승인없이 연장근무 가능 + “다음 시간 이후 분” | BOOLEAN + INTEGER(분) | 0이면 “입력없음” |
| 초과근무 알림 | 주간 사용 여부 | BOOLEAN | |
| 초과근무 알림 | 주간: N일차 기준 누적근무 M시간 초과 시 알림 | INTEGER 일차, INTEGER 시간 | |
| 초과근무 알림 | 월간 사용 여부 | BOOLEAN | |
| 초과근무 알림 | 월간: N일차 기준 누적근무 M시간 초과 시 알림 | INTEGER 일차, INTEGER 시간 | |
| 개인근무계획 작성 허용 | 허용 / 허용 안 함 | BOOLEAN 또는 CODE | allow / not-allow |

### 2.2 FLEX (선택적 근로시간제)

| 화면 블록 | 항목 | 타입 | 비고 |
|-----------|------|------|------|
| 근무일 설정 | 월~일별 | CODE | work / unpaid-holiday / paid-holiday. 7개 값. |
| 근무시간 설정 | 최소/최대 근무시간(시간/일) | INTEGER, INTEGER | |
| 근무시간 설정 | 의무근로시간대 | CODE | none / set |
| 근무시간 설정 | 근무일연장시간 | CODE | none / set |
| 근무시간 설정 | 휴게시간 타입 + 휴게시간 목록/출근기준 분 | 복합 | 일일근무규칙과 유사 구조 가능 |
| 퇴근미체크 처리 | (WEEKLY와 동일 구조) | 동일 | |
| 초과근무 알림 | (WEEKLY와 동일 구조) | 동일 | |
| 개인근무계획 작성 권한 | (WEEKLY와 동일) | 동일 | |

### 2.3 SHIFT (교대 근무)

UI: **근무시간 설정**, **퇴근미체크인 경우의 처리**, **연장근무 설정**, **초과근무 알림**, **개인근무계획 작성 허용 여부** (WEEKLY와 동일 5종). 1일 기준 근무시간은 TBL_WORK_TYPE.STD_WORK_HR 사용(예: 12시간).

| 화면 블록 | 항목 | 타입 | 비고 |
|-----------|------|------|------|
| (1일 기준 근무시간) | STD_WORK_HR | 이미 TBL_WORK_TYPE | 교대 기본 12시간 등 |
| 근무시간 설정 | 당일 출근/지각/퇴근/늦게 퇴근 산정 | WEEKLY와 동일 | CALC_* 4개 |
| 퇴근미체크 처리 | 처리 방식 + 소정근무시간 기준 | WEEKLY와 동일 | DEP_UNCHK_* |
| 연장근무 설정 | 신청·승인 필요 / 무승인 분 | WEEKLY와 동일 | OT_APRV_YN, OT_FREE_MIN |
| 초과근무 알림 | 주간/월간 | WEEKLY와 동일 | OT_WK_*, OT_MON_* |
| 개인근무계획 작성 허용 | 허용/허용 안 함 | WEEKLY와 동일 | PLAN_PERS_YN |

### 2.4 NO_MGMT (근무시간관리 대상 제외)

- 별도 저장 항목 없음 (설정 없음).

---

## 3. 설계 옵션

### 옵션 A: TBL_WORK_TYPE 컬럼 확장 (단일 테이블)

- **방식**: 근로형태당 한 행 유지, 필요한 설정을 모두 컬럼으로 추가.
- **장점**: 조회 단순(한 번에 로드), 트랜잭션 단순, 기존 WorkType 엔티티와 1:1.
- **단점**:
  - 컬럼 수 많아짐 (WEEKLY 전용, FLEX 전용이 섞임).
  - CATEGORY별로 사용하는 컬럼이 달라서 NULL 다수.
  - 요일별 설정(7개)을 컬럼 7개로 넣으면 테이블이 비대해짐.

**요일별 데이터 처리 예시 (A-1)**  
- WEEKLY: MON_DAY_WORK_RULE_ID, TUE_DAY_WORK_RULE_ID, … (7개) + SATURDAY_TYP_CD, SUNDAY_TYP_CD 등으로 휴무/휴일 구분.  

**요일별 데이터 처리 예시 (A-2)**  
- 요일별 값을 JSONB 한 컬럼에 저장.  
  - 예: `WK_DAY_RULE_JS JSONB` → `{"mon":"123","tue":"123",...,"sat":"saturday","sun":"holiday"}`  
  - 예: `FLEX_DAY_TYP_JS JSONB` → `{"mon":"work",...}`  
- 장점: 컬럼 수 고정, 요일 추가/변경에 유연.  
- 단점: DB에서 요일별 조건 검색/인덱스는 JSONB에 의존.

---

### 옵션 B: 근로형태 정책/설정 전용 테이블 분리 (1:1)

- **방식**: `TBL_WORK_TYPE`은 기존 유지. **TBL_WORK_TYPE_POLICY**(또는 TBL_WORK_TYPE_SETTINGS)를 새로 두고, WORK_TYP_ID로 1:1 연결.
- **장점**:
  - 기본 정보(이름, 코드, 카테고리 등)와 정책/상세 설정이 분리되어 역할이 분명함.
  - 정책만 조회/수정하는 API 분리 용이.
  - TBL_WORK_TYPE은 단순하게 유지 가능.
- **단점**: 조회 시 JOIN 필요(또는 별도 API 2번 호출).

**테이블 예시**

```text
TBL_WORK_TYPE_POLICY
  WORK_TYP_ID PK, FK → TBL_WORK_TYPE
  -- 공통 (YN 컬럼은 값 Y/N 통일)
  PLAN_PERS_YN CHAR(1)                  -- 개인근무계획 작성 허용 (Y/N)
  DEP_UNCHK_CD VARCHAR(20)              -- 퇴근 미체크 시 처리 (PLAN_SHOW_N / PLAN_SHOW_Y / NONE_HIDE_Y)
  DEP_UNCHK_STD_YN CHAR(1)              -- 위 처리 시 소정근무시간 기준 퇴근 (Y/N)
  OT_APRV_YN CHAR(1)                    -- 연장근무 신청·승인 필요 (Y/N)
  OT_FREE_MIN INTEGER                   -- 신청 없이 연장 가능 분 (0=입력없음)
  OT_WK_ALRM_YN CHAR(1)                 -- 주간 초과근무 알림 사용 (Y/N)
  OT_WK_DAY_CNT INTEGER                -- 주간 알림 기준 일차
  OT_WK_HOUR INTEGER                   -- 주간 알림 기준 시간
  OT_MON_ALRM_YN CHAR(1)                -- 월간 초과근무 알림 사용 (Y/N)
  OT_MON_DAY_CNT INTEGER                -- 월간 알림 기준 일차
  OT_MON_HOUR INTEGER                   -- 월간 알림 기준 시간
  -- 근무시간 산정 (WEEKLY)
  CALC_ST_FIX_YN CHAR(1)                -- 당일 출근 시 정해진 출근시간부터 산정 (Y/N)
  CALC_ST_IGN_LATE_YN CHAR(1)           -- 지각해도 정해진 출근시간부터 산정 (Y/N)
  CALC_ED_FIX_YN CHAR(1)                -- 당일 퇴근 시 정해진 퇴근시간으로 산정 (Y/N)
  CALC_ED_IGN_LATE_YN CHAR(1)           -- 늦게 퇴근해도 정해진 퇴근시간으로 산정 (Y/N)
  -- 요일별 JSONB
  WK_DAY_RULE_JS JSONB                 -- 주간 반복형 요일별 규칙
  FLEX_DAY_TYP_JS JSONB                 -- 선택근무제 요일별 구분
  -- FLEX 전용
  FLEX_MIN_HR INTEGER                   -- 1일 최소 근무시간
  FLEX_MAX_HR INTEGER                   -- 1일 최대 근무시간
  ...
```

**퇴근 미체크 코드 (DEP_UNCHK_CD)**

| 코드 | 의미 |
|------|------|
| PLAN_SHOW_N | 계획퇴근시간 사용 / 퇴근시간 표시 / 미체크 미표시 |
| PLAN_SHOW_Y | 계획퇴근시간 사용 / 퇴근시간 표시 / 미체크 표시 |
| NONE_HIDE_Y | 퇴근시간 미사용 / 퇴근시간 미표시 / 미체크 표시 |

#### TBL_WORK_TYPE_POLICY 컬럼 설명

| 컬럼 | 용도 | 화면에서의 의미 | 사용 구분 | 예시 값 |
|------|------|-----------------|-----------|---------|
| **WORK_TYP_ID** | 이 정책이 어떤 근로형태에 붙는지 | - | 공통 | 1 (TBL_WORK_TYPE PK) |
| **PLAN_PERS_YN** | 개인근무계획 작성 허용 여부 | "허용" / "허용 안 함" 라디오 | WEEKLY, FLEX | Y / N |
| **DEP_UNCHK_CD** | 퇴근 미체크 시 처리 방식 | 계획퇴근시간 사용·퇴근시간 표시·미체크 표시 조합 3가지 | WEEKLY, FLEX | PLAN_SHOW_N / PLAN_SHOW_Y / NONE_HIDE_Y |
| **DEP_UNCHK_STD_YN** | 위 처리 시 "소정근무시간 기준으로 퇴근" 체크 여부 | 퇴근미체크 처리 옵션 아래 체크박스 | WEEKLY, FLEX | Y / N |
| **OT_APRV_YN** | 연장근무 시 신청·승인 필요 여부 | "연장근무 신청 및 승인 필요" 체크 | WEEKLY, FLEX | Y / N |
| **OT_FREE_MIN** | 신청 없이 연장 가능한 시간(분) | "다음 시간 이후부터는 신청 필요" 옆 숫자(분). 0이면 "입력없음" | WEEKLY, FLEX | 0, 30, 60 … |
| **OT_WK_ALRM_YN** | 주간 초과근무 알림 사용 여부 | "주간 … 시간을 초과하면 알림" 체크 | WEEKLY, FLEX | Y / N |
| **OT_WK_DAY_CNT** | 주간 알림 기준: N일차 | "N일차 기준 누적근무" 앞 숫자 | WEEKLY, FLEX | 4, 5 … |
| **OT_WK_HOUR** | 주간 알림 기준: M시간 | "M시간을 초과하면 알림" 숫자 | WEEKLY, FLEX | 40, 52 … |
| **OT_MON_ALRM_YN** | 월간 초과근무 알림 사용 여부 | "월간 … 시간을 초과하면 알림" 체크 | WEEKLY, FLEX | Y / N |
| **OT_MON_DAY_CNT** | 월간 알림 기준: N일차 | "N일차 기준 누적근무" 앞 숫자 | WEEKLY, FLEX | 25, 26 … |
| **OT_MON_HOUR** | 월간 알림 기준: M시간 | "M시간을 초과하면 알림" 숫자 | WEEKLY, FLEX | 168, 209 … |
| **CALC_ST_FIX_YN** | 출근시간 기준 산정: 당일 출근 시 | "당일 출근해도 정해진 출근시간부터 근무시간 산정" 체크 | WEEKLY | Y / N |
| **CALC_ST_IGN_LATE_YN** | 출근시간 기준 산정: 지각 시 | "지각해도 정해진 출근시간부터 근무시간 산정" 체크 | WEEKLY | Y / N |
| **CALC_ED_FIX_YN** | 퇴근시간 기준 산정: 당일 퇴근 시 | "당일 퇴근해도 정해진 퇴근시간으로 근무시간 산정" 체크 | WEEKLY | Y / N |
| **CALC_ED_IGN_LATE_YN** | 퇴근시간 기준 산정: 늦게 퇴근 시 | "늦게 퇴근해도 정해진 퇴근시간으로 근무시간 산정" 체크 | WEEKLY | Y / N |
| **WK_DAY_RULE_JS** | 주간 반복형 요일별 적용 규칙 | 월~일 각각 "어떤 일일근무규칙/휴무/휴일" 적용할지 | WEEKLY | JSON 예시 아래 참고 |
| **FLEX_DAY_TYP_JS** | 선택근무제 요일별 근무일 구분 | 월~일 각각 근무일/무급휴무일/유급휴일 | FLEX | JSON 예시 아래 참고 |
| **FLEX_MIN_HR** | 선택근무제 1일 최소 근무시간 | "최소근무시간 N 시간/일" | FLEX | 0, 4, 6 … |
| **FLEX_MAX_HR** | 선택근무제 1일 최대 근무시간 | "최대근무시간 N 시간/일" | FLEX | 8, 10, 12 … |

**요일별 JSONB 예시**

- **WK_DAY_RULE_JS**: 월~일마다 "적용할 일일근무규칙 ID" 또는 "휴무/휴일" 코드.
  ```json
  { "mon": "123", "tue": "123", "wed": "123", "thu": "123", "fri": "123", "sat": "saturday", "sun": "holiday" }
  ```
  - `123` = TBL_DAILY_WORK_RULE의 DAY_WORK_RULE_ID
  - `saturday` = 휴무일, `holiday` = 퇴일
- **FLEX_DAY_TYP_JS**: 요일별 근무일/휴무/휴일.
  ```json
  { "mon": "work", "tue": "work", "wed": "work", "thu": "work", "fri": "work", "sat": "unpaid-holiday", "sun": "paid-holiday" }
  ```

**정리**

- 한 근로형태당 **정책 행 1개**만 둔다 (WORK_TYP_ID = PK이자 FK).
- **CATEGORY가 WEEKLY**이면 WK_DAY_RULE_JS, CALC_* 4개, DEP_UNCHK_*, OT_*, PLAN_PERS_YN 등만 의미 있고, FLEX_*는 NULL 가능.
- **CATEGORY가 FLEX**이면 FLEX_DAY_TYP_JS, FLEX_MIN_HR/FLEX_MAX_HR, DEP_UNCHK_*, OT_*, PLAN_PERS_YN 등만 쓰고, WK_DAY_RULE_JS, CALC_* 등은 NULL 가능.
- **CATEGORY가 SHIFT**이면 WEEKLY와 동일하게 CALC_*, DEP_UNCHK_*, OT_*, PLAN_PERS_YN 사용. WK_DAY_RULE_JS는 미사용(교대는 근무일별 규칙 별도 없음). 1일 기준 시간은 TBL_WORK_TYPE.STD_WORK_HR.
- 요일별은 **JSONB 한 컬럼**으로 두고, 나머지는 플래그/숫자/코드로 두는 방식이 컬럼 수와 확장성 균형에 유리.

---

### 옵션 C: 카테고리별 정책 테이블 분리 (1:1 per category)

- **방식**:  
  - `TBL_WORK_TYPE_WEEKLY_POLICY` (WEEKLY 전용)  
  - `TBL_WORK_TYPE_FLEX_POLICY` (FLEX 전용)  
  각각 WORK_TYP_ID FK 1:1.
- **장점**: 카테고리별로 필요한 컬럼만 정의 가능, 스키마가 의도에 맞게 분리됨.
- **단점**: 테이블 3개 증가, 카테고리 변경 시 데이터 이전/정합성 처리 필요, API/도메인도 카테고리별 분기.

---

### 옵션 D: 요일별 행으로 저장 (정규화)

- **방식**:  
  - “근로형태 + 요일” 단위로 한 행.  
  - 예: `TBL_WORK_TYPE_DAY_RULE (WORK_TYP_ID, DAY_OF_WEEK, DAY_WORK_RULE_ID or RULE_TYP_CD)`.
- **장점**: 요일 추가/변경이 행 추가/수정으로만 처리 가능, 인덱스/조회 패턴이 명확할 수 있음.
- **단점**: 7행/근로형태, 조회 후 애플리케이션에서 요일별 맵으로 조립 필요.

---

## 4. 권장안 요약

| 구분 | 권장 | 이유 |
|------|------|------|
| **기본 구조** | **옵션 B** (TBL_WORK_TYPE_POLICY 1:1) | 기본 정보와 정책이 분리되어 유지보수·API 설계가 쉬움. TBL_WORK_TYPE은 기존 마이그레이션 부담 최소. |
| **요일별 데이터** | **JSONB 한 컬럼** (WK_DAY_RULE_JS, FLEX_DAY_TYP_JS) | 요일 7개 고정이면 7컬럼도 가능하나, JSONB가 확장·프론트 구조와 맞추기 좋고, 컬럼 수 폭증을 막을 수 있음. |
| **카테고리 전용 컬럼** | **같은 POLICY 테이블에 nullable 컬럼** | WEEKLY만 쓰는 컬럼, FLEX만 쓰는 컬럼을 한 테이블에 두고, CATEGORY에 따라 사용. 카테고리별 테이블(옵션 C)은 복잡도 대비 이득이 크지 않으면 보류. |

---

## 5. ER 관계 (권장안 기준)

```mermaid
erDiagram
    TBL_WORK_TYPE ||--|| TBL_WORK_TYPE_POLICY : "1:1"
    TBL_WORK_TYPE {
        bigint WORK_TYP_ID PK
        bigint COMPANY_ID
        varchar WORK_TYP_NM
        varchar CATEGORY
        numeric STD_WORK_HR
        boolean IS_ACTIVE
    }
    TBL_WORK_TYPE_POLICY {
        bigint WORK_TYP_ID PK,FK
        char PLAN_PERS_YN
        varchar DEP_UNCHK_CD
        char DEP_UNCHK_STD_YN
        char OT_APRV_YN
        integer OT_FREE_MIN
        char OT_WK_ALRM_YN
        integer OT_WK_DAY_CNT
        integer OT_WK_HOUR
        char OT_MON_ALRM_YN
        integer OT_MON_DAY_CNT
        integer OT_MON_HOUR
        char CALC_ST_FIX_YN
        char CALC_ST_IGN_LATE_YN
        char CALC_ED_FIX_YN
        char CALC_ED_IGN_LATE_YN
        jsonb WK_DAY_RULE_JS
        jsonb FLEX_DAY_TYP_JS
        integer FLEX_MIN_HR
        integer FLEX_MAX_HR
    }
    TBL_DAILY_WORK_RULE }o--o{ TBL_WORK_TYPE_POLICY : "WK_DAY_RULE_JS 참조"
```

- `WK_DAY_RULE_JS`: 요일(mon~sun) → 일일근무규칙 ID 또는 `saturday`/`holiday` 문자열.
- `TBL_DAILY_WORK_RULE`은 기존 인사설정용 테이블이며, WK_DAY_RULE_JS의 ID가 이를 참조.
- YN 컬럼(PLAN_PERS_YN, DEP_UNCHK_STD_YN, OT_APRV_YN, OT_WK_ALRM_YN, OT_MON_ALRM_YN, CALC_*_YN)은 값 **Y/N** 통일.

---

## 6. 트레이드오프 요약

| 선택 | 트레이드오프 |
|------|----------------|
| **정책 테이블 분리 (B)** | JOIN/2번 조회로 인한 약간의 복잡도 ↔ 도메인·스키마 명확성 |
| **요일별 JSONB** | DB에서 요일 단위 조건 검색 불편 ↔ 컬럼 수 감소·변경 용이 |
| **카테고리별 컬럼 한 테이블** | NULL 많음 ↔ 테이블 수 유지·구현 단순 |

---

## 7. 다음 단계 (개발 시)

1. **마이그레이션**: `TBL_WORK_TYPE_POLICY` 생성, WORK_TYP_ID FK, NOT NULL 및 기본값 정의.
2. **엔티티**: `WorkTypePolicy` (또는 `WorkTypeSettings`) 엔티티 추가, `WorkType`과 1:1.
3. **API**: WorkType 조회 시 정책 포함 여부(또는 별도 GET /work-types/:id/policy) 정의.
4. **프론트**: 저장 시 기존 기본 정보 + 정책 필드를 한 번에(또는 정책만) PATCH/PUT.

이 문서는 **테이블 설계 분석**까지만 다루며, 실제 DDL·엔티티·API 설계는 개발 단계에서 진행하면 됨.

---

## 8. 네이밍 규칙 (기존 → 최종)

| 구분 | 기존 | 최종 |
|------|------|------|
| 개인근무계획 | PERSONAL_WORK_PLAN_ALLOWED_YN | PLAN_PERS_YN |
| 퇴근 미체크 | DEPART_UNCHECK_POLICY_CD | DEP_UNCHK_CD |
| 퇴근 미체크 소정시간 | DEPART_UNCHECK_USE_STD_HOURS_YN | DEP_UNCHK_STD_YN |
| 연장근무 승인 | OVERTIME_APPROVAL_REQUIRED_YN | OT_APRV_YN |
| 연장근무 무승인 분 | OVERTIME_NO_APPROVAL_MINUTES | OT_FREE_MIN |
| 초과근무 알림(주) | OT_WEEKLY_ALERT_ENABLED_YN / _DAY_CNT / _HOURS | OT_WK_ALRM_YN / OT_WK_DAY_CNT / OT_WK_HOUR |
| 초과근무 알림(월) | OT_MONTHLY_ALERT_ENABLED_YN / _DAY_CNT / _HOURS | OT_MON_ALRM_YN / OT_MON_DAY_CNT / OT_MON_HOUR |
| 근무시간 산정(WEEKLY) | WORK_TIME_CALC_START_FIXED_YN 등 4개 | CALC_ST_FIX_YN / CALC_ST_IGN_LATE_YN / CALC_ED_FIX_YN / CALC_ED_IGN_LATE_YN |
| 요일 규칙 JSON | WEEKLY_DAY_POLICY_JSON / FLEX_DAY_TYPE_JSON | WK_DAY_RULE_JS / FLEX_DAY_TYP_JS |
| 선택근무 시간 | FLEX_MIN_HOURS_PER_DAY / FLEX_MAX_HOURS_PER_DAY | FLEX_MIN_HR / FLEX_MAX_HR |

- **YN 컬럼**: 값은 **Y / N** 통일 (BOOLEAN 대신 CHAR(1) 또는 VARCHAR(1) 사용 시).
- **퇴근 미체크 코드 (DEP_UNCHK_CD)**: PLAN_SHOW_N / PLAN_SHOW_Y / NONE_HIDE_Y (의미는 본문 표 참고).

---

## 9. 개발 방향 요약 (옵션 B 권장안)

아래는 **옵션 B(정책 테이블 1:1 분리)** 로 실제 개발할 때의 방향 요약이다.

### 9.1 구조 한 줄 요약

- **TBL_WORK_TYPE** : 그대로 유지 (이름, 코드, 구분, 기준근무시간 등).
- **TBL_WORK_TYPE_POLICY** : 새로 생성. `WORK_TYP_ID` 1개당 1행, **근로형태별 상세 정책**만 저장.
- **관계** : `TBL_WORK_TYPE` 1 : 1 `TBL_WORK_TYPE_POLICY` (WORK_TYP_ID = PK이자 FK).

### 9.2 옵션 B를 쓰는 이유

| 항목 | 내용 |
|------|------|
| **역할 분리** | 기본 정보(WorkType) vs 정책/설정(Policy)이 명확함. |
| **기존 부담** | TBL_WORK_TYPE 스키마는 건드리지 않아도 됨. |
| **API 설계** | 정책만 조회/수정하는 엔드포인트 분리 가능. |
| **트레이드오프** | 조회 시 JOIN 또는 별도 1회 호출 필요. |

### 9.3 개발 순서 (권장)

| 단계 | 작업 | 비고 |
|------|------|------|
| 1 | **DB 마이그레이션** | `TBL_WORK_TYPE_POLICY` DDL 생성. WORK_TYP_ID PK,FK, 문서 3절 테이블 예시 컬럼 반영. YN → CHAR(1) Y/N, JSONB 2컬럼. |
| 2 | **백엔드 엔티티** | `WorkTypePolicy` 엔티티 추가. `WorkType`과 1:1 매핑. |
| 3 | **백엔드 DTO·서비스** | 정책 조회/저장용 Request·Response DTO. WorkType 조회 시 정책 포함 여부 또는 별도 GET /work-types/:id/policy. |
| 4 | **백엔드 API** | WorkType 생성 시 정책 행 생성(기본값) 또는 별도 POST. WorkType 수정 시 정책 함께 수정할 PUT/PATCH. |
| 5 | **프론트 API·타입** | workType.api에 정책 필드 또는 policy 전용 API. WorkType + Policy 타입 정의. |
| 6 | **프론트 폼 연동** | WorkTypesPage에서 구분(WEEKLY/FLEX/SHIFT/NO_MGMT)별 입력 필드를 정책 API와 연결, 저장 시 정책까지 전송. |

### 9.4 정책 테이블에서 다루는 것

- **공통(구분 무관)** : 개인근무계획 허용(PLAN_PERS_YN), 퇴근 미체크(DEP_UNCHK_CD, DEP_UNCHK_STD_YN), 연장근무(OT_APRV_YN, OT_FREE_MIN), 초과근무 알림(OT_WK_*, OT_MON_*).
- **WEEKLY / SHIFT** : 근무시간 산정(CALC_* 4개). WEEKLY만 요일별 규칙(WK_DAY_RULE_JS).
- **FLEX** : 요일별 구분(FLEX_DAY_TYP_JS), 1일 최소/최대 근무시간(FLEX_MIN_HR, FLEX_MAX_HR).
- **NO_MGMT** : 별도 설정 없음(정책 행만 두거나 최소 컬럼만).

### 9.5 구분(CATEGORY) 변경 시 TBL_WORK_TYPE_POLICY 데이터 처리

**상황**: 사용자가 근로형태를 WEEKLY로 저장한 뒤 구분을 FLEX로 변경하는 경우, 같은 WORK_TYP_ID에 대한 정책 행에는 이미 WEEKLY 전용 컬럼(WK_DAY_RULE_JS, CALC_* 등) 값이 들어 있다. 이 데이터를 어떻게 다룰지 정책이 필요함.

**근태관리 관점**: 구분별로 근태 규칙을 적용할 때, **현재 구분에 해당하는 데이터만** 행에 있으면 해석이 명확하다. 이전 구분 값이 그대로 남아 있으면 (예: FLEX인데 WK_DAY_RULE_JS가 채워져 있음) 혼동·버그 가능성이 생기므로, **구분 변경 시 이전 구분 전용 컬럼은 초기화**하는 것을 권장한다.

#### 권장안: 구분 변경 시 이전 구분 전용 컬럼 초기화

| 항목 | 처리 방식 |
|------|-----------|
| **행** | 구분 변경 시에도 **정책 행은 삭제·재생성하지 않음**. 1근로형태 1행 유지. |
| **저장** | 수정 API에서 **CATEGORY가 이전 값에서 바뀐 경우**, 이전 구분 전용 컬럼을 **NULL(또는 기본값)로 UPDATE**한 뒤, 현재 구분에 해당하는 컬럼만 요청 값으로 UPDATE. |
| **조회** | 조회 시 **현재 CATEGORY**에 해당하는 컬럼만 DTO/화면에 매핑. |
| **결과** | 한 행에는 **현재 구분에 맞는 데이터만** 의미 있게 남음. 근태 로직·운영·디버깅 시 혼동 없음. |

- **장점**: 근태관리 시 이 근로형태 = 이 구분 = 이 컬럼들만 유효가 명확함. 데이터 해석이 단순함.
- **단점**: 구분을 되돌리면 이전 설정은 사라지고, 사용자가 다시 입력해야 함. 백엔드에서 구분 변경 여부 판단 및 컬럼별 초기화 로직 필요.

**초기화 대상 컬럼 (구분별)**  
- 이전 CATEGORY가 **WEEKLY**였으면: WK_DAY_RULE_JS, CALC_ST_FIX_YN, CALC_ST_IGN_LATE_YN, CALC_ED_FIX_YN, CALC_ED_IGN_LATE_YN → NULL.  
- 이전 CATEGORY가 **FLEX**였으면: FLEX_DAY_TYP_JS, FLEX_MIN_HR, FLEX_MAX_HR → NULL.  
- 이전 CATEGORY가 **SHIFT**였으면: CALC_* 4개 → NULL. (WEEKLY와 동일 정책 컬럼 사용)  
- **NO_MGMT**는 전용 컬럼이 없으므로 초기화할 구분 전용 컬럼 없음.  
- 공통 컬럼(PLAN_PERS_YN, DEP_UNCHK_*, OT_*, …)은 구분 변경 시에도 **초기화하지 않음**. 요청에 포함되면 갱신, 없으면 유지.

#### 대안: 이전 구분 데이터 유지 (복귀 시 복원 필요할 때만)

- 구분 변경 시 **다른 구분 전용 컬럼은 건드리지 않고**, 현재 CATEGORY에 해당하는 컬럼만 요청으로 UPDATE.
- **장점**: 구분을 되돌리면 이전 설정이 그대로 복원됨.
- **단점**: 한 행에 여러 구분의 데이터가 섞여 있어, 근태 로직/운영 시 지금 쓰는 구분만 보라는 규칙을 지켜야 하고, 실수 시 혼동 가능.

#### 구현 시 공통 규칙 (권장안: 구분 변경 시 초기화)

1. **WorkType 수정 API**  
   - Request에 **이전 CATEGORY**(또는 DB에서 조회한 현재 CATEGORY)와 **새 CATEGORY**를 비교.  
   - **CATEGORY가 바뀐 경우**: 위 "초기화 대상 컬럼"에 따라, **이전 구분 전용 컬럼만 NULL로 UPDATE**한 뒤, Request DTO의 정책 필드로 현재 구분 컬럼 갱신.  
   - **CATEGORY가 그대로인 경우**: Request에 들어온 정책 필드만 반영(기존과 동일).
2. **프론트**  
   - 저장 시 **현재 선택된 구분**에 해당하는 입력만 정책 DTO에 담아 전송.  
   - 구분을 변경해서 저장하면, 백엔드가 이전 구분 컬럼을 초기화하므로 별도 전송 불필요.  
   - **CATEGORY 변경 저장 시**: 반드시 **Confirm** 후 저장. 안내 문구에 **"이전 설정이 초기화됩니다(복구 불가)."** 포함.
3. **신규 생성**  
   - 근로형태 생성 시 정책 행 1개 생성. CATEGORY에 따라 필요한 컬럼만 기본값으로 채우고 나머지는 NULL.

#### CATEGORY 변경 저장 시 UX (프론트)

- **조건**: 수정 화면에서 **구분(CATEGORY)** 이 이전 저장값과 다를 때 저장 버튼 클릭 시.
- **동작**: 저장 전 **Confirm** 표시. 사용자가 확인해야만 API 호출.
- **안내 문구**: 반드시 다음 내용 포함.  
  - **"이전 설정이 초기화됩니다(복구 불가)."**  
  - 예시: "구분을 변경하면 해당 근로형태의 이전 구분 설정(근무시간 산정, 요일별 규칙 등)이 모두 초기화되며 복구할 수 없습니다. 계속하시겠습니까?"
- **목적**: 실수로 구분 변경 저장하는 것을 줄이고, 초기화 영향에 대한 인지 유도.

#### 트레이드오프 요약

| 방식 | 구분 되돌리기 | 근태관리·데이터 해석 | 구현 |
|------|----------------|----------------------|------|
| **권장: 구분 변경 시 이전 구분 컬럼 초기화** | 복원 불가, 재입력 | 현재 구분만 유효 → 명확 | 구분 변경 감지 + 컬럼별 NULL 처리 |
| **대안: 이전 구분 데이터 유지** | 이전 설정 복원 가능 | "현재 구분만 사용" 규칙 필요, 혼동 가능 | 단순(현재 구분만 읽기/쓰기) |

개발 시에는 **권장안(구분 변경 시 이전 구분 전용 컬럼 초기화)** 으로 구현하여, 근태관리 시 구분과 데이터가 일치하도록 한다.

### 9.6 이 문서에서 개발에 바로 쓸 부분

- **테이블 스키마** : 3절 옵션 B “테이블 예시” + 5절 ER 다이어그램.
- **컬럼 의미·값** : 3절 “TBL_WORK_TYPE_POLICY 컬럼 설명” 표, 퇴근 미체크 코드 표, 요일별 JSONB 예시.
- **네이밍** : 8절 네이밍 규칙(기존→최종).
- **다음 단계** : 7절(마이그레이션 → 엔티티 → API → 프론트).
