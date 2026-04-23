-- ============================================================================
-- V12: 전자결재 양식 테이블 재설계
-- ============================================================================

-- ============================================================================
-- 1. 공통코드 그룹 추가 (APV_FORM_CAT: 양식 분류)
-- ============================================================================

INSERT INTO TBL_COM_CD_GRP (GRP_CD, GRP_NM, USE_YN, REMARKS, SAVE_USER) VALUES
('APV_FORM_CAT', '양식 분류', 'Y', '전자결재 양식 분류 코드', 'SYSTEM')
ON CONFLICT (GRP_CD) DO NOTHING;

-- ============================================================================
-- 2. 공통코드 상세 추가 (양식 분류)
-- ============================================================================

INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_FORM_CAT', 'H', '인사', 'Human Resources', 1, 'Y', 'SYSTEM'),
('APV_FORM_CAT', 'F', '재무', 'Finance', 2, 'Y', 'SYSTEM'),
('APV_FORM_CAT', 'G', '총무', 'General Affairs', 3, 'Y', 'SYSTEM'),
('APV_FORM_CAT', 'S', '영업', 'Sales', 4, 'Y', 'SYSTEM'),
('APV_FORM_CAT', 'D', '개발', 'Development', 5, 'Y', 'SYSTEM'),
('APV_FORM_CAT', 'E', '기타', 'Etc', 99, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- ============================================================================
-- 3. 공통코드 그룹 추가 (APV_FORMAT: 결재 포맷)
-- ============================================================================

INSERT INTO TBL_COM_CD_GRP (GRP_CD, GRP_NM, USE_YN, REMARKS, SAVE_USER) VALUES
('APV_FORMAT', '결재 포맷', 'Y', '전자결재 양식 포맷 유형', 'SYSTEM')
ON CONFLICT (GRP_CD) DO NOTHING;

-- ============================================================================
-- 4. 공통코드 상세 추가 (결재 포맷)
-- ============================================================================

INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_FORMAT', 'APPROVAL', '결재', 'Approval', 1, 'Y', 'SYSTEM'),
('APV_FORMAT', 'APPLICATION', '신청', 'Application', 2, 'Y', 'SYSTEM'),
('APV_FORMAT', 'INTERNAL', '사내 송수신', 'Internal', 3, 'Y', 'SYSTEM'),
('APV_FORMAT', 'CIRCULAR', '회람', 'Circular', 4, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- ============================================================================
-- 5. TBL_APPROVAL_FORM 컬럼 추가
-- ============================================================================

-- 양식코드 (H001, F002 등)
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS FORM_CD VARCHAR(10);

-- 분류코드 (공통코드 APV_FORM_CAT 참조)
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS CATEGORY_CD VARCHAR(3);

-- 설명
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS DESCRIPTION VARCHAR(500);

-- 약칭 (문서번호 생성용)
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS ABBR VARCHAR(20);

-- 결재 포맷 (공통코드 APV_FORMAT 참조)
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS FORMAT_CD VARCHAR(20) DEFAULT 'APPROVAL';

-- 보존 연한 (년)
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS RETENTION_YEAR INTEGER DEFAULT 5;

-- 보안 등급 (S/A/B/C)
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS SECURITY_GRADE VARCHAR(1) DEFAULT 'B';

-- 변경 금지 여부
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS EDIT_LOCK_YN VARCHAR(1) DEFAULT 'N';

-- 모듈 사용 여부
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS USE_MODULE_YN VARCHAR(1) DEFAULT 'N';

-- 외부 기안 여부
ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS EXTERNAL_DRAFT_YN VARCHAR(1) DEFAULT 'N';

-- ============================================================================
-- 6. 기존 CATEGORY 데이터 → CATEGORY_CD 마이그레이션
-- ============================================================================

UPDATE TBL_APPROVAL_FORM
SET CATEGORY_CD = CASE 
    WHEN CATEGORY = '인사' THEN 'H'
    WHEN CATEGORY = '재무' OR CATEGORY = '회계' THEN 'F'
    WHEN CATEGORY = '총무' THEN 'G'
    WHEN CATEGORY = '영업' THEN 'S'
    WHEN CATEGORY = '개발' THEN 'D'
    WHEN CATEGORY = '공통' THEN 'E'
    ELSE 'E'
END
WHERE CATEGORY_CD IS NULL;

-- ============================================================================
-- 7. FORM_CD 자동 생성 (기존 데이터)
-- ============================================================================

-- 기존 데이터에 FORM_CD가 없는 경우 자동 생성
WITH numbered AS (
    SELECT 
        APV_FORM_ID,
        CATEGORY_CD,
        ROW_NUMBER() OVER (PARTITION BY CATEGORY_CD ORDER BY APV_FORM_ID) as seq
    FROM TBL_APPROVAL_FORM
    WHERE FORM_CD IS NULL
)
UPDATE TBL_APPROVAL_FORM f
SET FORM_CD = n.CATEGORY_CD || LPAD(n.seq::TEXT, 3, '0')
FROM numbered n
WHERE f.APV_FORM_ID = n.APV_FORM_ID;

-- ============================================================================
-- 8. 인덱스 추가
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_approval_form_category_cd ON TBL_APPROVAL_FORM (CATEGORY_CD);
CREATE INDEX IF NOT EXISTS idx_approval_form_form_cd ON TBL_APPROVAL_FORM (FORM_CD);
CREATE INDEX IF NOT EXISTS idx_approval_form_format_cd ON TBL_APPROVAL_FORM (FORMAT_CD);

-- ============================================================================
-- 9. UNIQUE 제약 추가 (FORM_CD는 회사 내에서 유일)
-- ============================================================================

-- 기존 중복 데이터가 있을 수 있으므로 조건부 생성
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'uq_approval_form_company_form_cd'
    ) THEN
        ALTER TABLE TBL_APPROVAL_FORM 
        ADD CONSTRAINT uq_approval_form_company_form_cd UNIQUE (COMPANY_ID, FORM_CD);
    END IF;
EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'Constraint uq_approval_form_company_form_cd could not be created: %', SQLERRM;
END $$;

-- ============================================================================
-- 10. 컬럼 코멘트 추가
-- ============================================================================

COMMENT ON COLUMN TBL_APPROVAL_FORM.FORM_CD IS '양식코드 (분류코드+일련번호 3자리, 예: H001)';
COMMENT ON COLUMN TBL_APPROVAL_FORM.CATEGORY_CD IS '분류코드 (APV_FORM_CAT: H/F/G/S/D/E)';
COMMENT ON COLUMN TBL_APPROVAL_FORM.DESCRIPTION IS '양식 설명';
COMMENT ON COLUMN TBL_APPROVAL_FORM.ABBR IS '약칭 (문서번호 생성용)';
COMMENT ON COLUMN TBL_APPROVAL_FORM.FORMAT_CD IS '결재 포맷 (APV_FORMAT: APPROVAL/APPLICATION/INTERNAL/CIRCULAR)';
COMMENT ON COLUMN TBL_APPROVAL_FORM.RETENTION_YEAR IS '보존 연한 (년)';
COMMENT ON COLUMN TBL_APPROVAL_FORM.SECURITY_GRADE IS '보안 등급 (APV_SEC_GRD: S/A/B/C)';
COMMENT ON COLUMN TBL_APPROVAL_FORM.EDIT_LOCK_YN IS '변경 금지 여부';
COMMENT ON COLUMN TBL_APPROVAL_FORM.USE_MODULE_YN IS '모듈 사용 여부';
COMMENT ON COLUMN TBL_APPROVAL_FORM.EXTERNAL_DRAFT_YN IS '외부 기안 여부';
