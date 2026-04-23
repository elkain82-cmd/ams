# V4~V7 vs V1·V3 중복 검토

## 결론: **V4, V5, V6, V7 내용은 이미 V1·V3에 포함되어 있음**

원격(origin dev)에서 V4~V7 파일을 삭제한 이유는, 해당 내용을 **V1(init_schema)** 과 **V3(insert_seed_data)** 에 통합했기 때문입니다.

---

## 1. TBL_WORK_TYPE_POLICY (V6)

| 구분 | 위치 | 내용 |
|------|------|------|
| **V1** | `V1__init_schema.sql` 라인 283~312 | `CREATE TABLE TBL_WORK_TYPE_POLICY` (V6와 동일 컬럼·구조) |
| **V6** | `V6__create_work_type_policy.sql` | 동일한 `CREATE TABLE TBL_WORK_TYPE_POLICY` |

→ **V6는 V1과 중복.** 신규 DB는 V1만으로 테이블 생성됨.

---

## 2. TBL_WORK_TYPE_POLICY 시드 (V7)

| 구분 | 위치 | 내용 |
|------|------|------|
| **V3** | `V3__insert_seed_data.sql` 라인 51~55 | `INSERT INTO TBL_WORK_TYPE_POLICY (WORK_TYP_ID) SELECT ... WHERE NOT EXISTS ...` |
| **V7** | `V7__insert_work_type_policy_for_existing.sql` | 동일한 로직 |

→ **V7은 V3과 중복.**

---

## 3. TBL_DAILY_WORK_RULE 구조 (V4)

| 구분 | 위치 | 내용 |
|------|------|------|
| **V1** | `V1__init_schema.sql` 라인 1357~1400 | `CREATE TABLE TBL_DAILY_WORK_RULE` (WORK_RULE_CATEGORY_NM, COMMUTE_TYP_CD 등 V4와 동일 구조) |
| **V4** | `V4__recreate_daily_work_rule_with_category.sql` | 기존 테이블 DROP 후 동일 구조로 재생성 |

→ **V1이 이미 최신 구조**이므로, 신규 DB에서는 V4가 없어도 됨.  
  (기존 DB에서 “구 구조 → 신 구조” 마이그레이션이 필요했던 시점용이었음.)

---

## 4. 일일근무규칙 시드 (V5)

| 구분 | 위치 | 내용 |
|------|------|------|
| **V3** | `V3__insert_seed_data.sql` 라인 233~285 등 | 8시출근, 교대-야간, 교대-주간, 자율출퇴근 INSERT + 휴게시간 |
| **V5** | `V5__insert_daily_work_rule_seed_data.sql` | 동일한 규칙명·카테고리로 INSERT (일부 값만 미세 차이) |

→ **V5는 V3과 실질적으로 중복.**

---

## 5. 로컬에서 V4~V7을 다시 둔 경우 주의사항

- **V1·V3만 실행되는 DB(원격 dev 기준)**  
  - TBL_WORK_TYPE_POLICY, TBL_DAILY_WORK_RULE 모두 V1에서 생성  
  - TBL_WORK_TYPE_POLICY 시드·일일근무규칙 시드는 V3에서 삽입  

- **로컬에 V4~V7 파일이 있으면**  
  - Flyway가 V4~V7까지 실행함  
  - **V4**: `TBL_DAILY_WORK_RULE` DROP 후 재생성 → **기존 데이터 삭제 위험**  
  - **V6**: `CREATE TABLE IF NOT EXISTS`로 수정해 두었으면 “already exists”는 피할 수 있음  

→ **원격 dev와 동일하게 가려면 V4~V7 파일을 두지 않고, V1·V3만 사용하는 것이 안전합니다.**  
  이미 테이블이 있는 DB에 V4를 실행하면 데이터가 날아갈 수 있으므로, V4~V7 복구본은 “참고/백업”으로만 두고, 실제 마이그레이션에서는 제외하는 것을 권장합니다.
