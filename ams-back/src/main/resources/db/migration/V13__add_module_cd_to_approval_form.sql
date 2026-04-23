-- ============================================================================
-- V13: 전자결재 양식 모듈 연동 (MODULE_CD 컬럼 추가)
-- ============================================================================

-- ============================================================================
-- 1. 공통코드 그룹 추가 (APV_MODULE: 결재 연동 모듈)
-- ============================================================================

INSERT INTO TBL_COM_CD_GRP (GRP_CD, GRP_NM, USE_YN, REMARKS, SAVE_USER) VALUES
('APV_MODULE', '결재 연동 모듈', 'Y', '전자결재와 연동되는 모듈 코드', 'SYSTEM')
ON CONFLICT (GRP_CD) DO NOTHING;

-- ============================================================================
-- 2. 공통코드 상세 추가 (결재 연동 모듈)
-- ============================================================================

INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_MODULE', 'LEAVE', '휴가신청', 'Leave Request', 1, 'Y', 'SYSTEM'),
('APV_MODULE', 'OVERTIME', '연장근무신청', 'Overtime Request', 2, 'Y', 'SYSTEM'),
('APV_MODULE', 'WORK_PLAN', '근무계획변경', 'Work Plan Change', 3, 'Y', 'SYSTEM'),
('APV_MODULE', 'BUSINESS_TRIP', '출장신청', 'Business Trip', 4, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- ============================================================================
-- 3. TBL_APPROVAL_FORM에 MODULE_CD 컬럼 추가
-- ============================================================================

ALTER TABLE TBL_APPROVAL_FORM 
ADD COLUMN IF NOT EXISTS MODULE_CD VARCHAR(30);

-- ============================================================================
-- 4. 인덱스 추가 (모듈별 양식 조회 최적화)
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_approval_form_module_cd ON TBL_APPROVAL_FORM (MODULE_CD);

-- ============================================================================
-- 5. UNIQUE 제약 추가 (회사 내 모듈당 하나의 양식만 연동 가능)
-- ============================================================================

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'uq_approval_form_company_module'
    ) THEN
        ALTER TABLE TBL_APPROVAL_FORM 
        ADD CONSTRAINT uq_approval_form_company_module UNIQUE (COMPANY_ID, MODULE_CD);
    END IF;
EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'Constraint uq_approval_form_company_module could not be created: %', SQLERRM;
END $$;

-- ============================================================================
-- 6. 컬럼 코멘트 추가
-- ============================================================================

COMMENT ON COLUMN TBL_APPROVAL_FORM.MODULE_CD IS '연동 모듈 코드 (APV_MODULE: LEAVE/OVERTIME/WORK_PLAN/BUSINESS_TRIP)';
