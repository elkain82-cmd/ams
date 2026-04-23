-- ============================================================================
-- V11: 전자결재 기본 설정 및 관리자 테이블 + 공통코드
-- ============================================================================

-- ============================================================================
-- 1. 공통코드 그룹 추가 (TBL_COM_CD_GRP)
-- ============================================================================

INSERT INTO TBL_COM_CD_GRP (GRP_CD, GRP_NM, USE_YN, REMARKS, SAVE_USER) VALUES
('APV_SEC_GRD', '보안 등급', 'Y', '전자결재 보안 등급', 'SYSTEM'),
('APV_DELAY', '지연 문서 표시', 'Y', '지연 문서 표시 일수', 'SYSTEM'),
('APV_SERIAL_TYP', '문서번호 약칭/소속', 'Y', '문서번호 생성 시 약칭/소속 사용', 'SYSTEM'),
('APV_DT_FMT', '문서번호 날짜형식', 'Y', '문서번호 날짜 포맷', 'SYSTEM'),
('APV_SMS_MTD', 'SMS 전송 방법', 'Y', 'SMS 전송 방법', 'SYSTEM'),
('APV_SUBST', '대결 설정', 'Y', '대결 허용 범위', 'SYSTEM'),
('APV_DEFER', '후결 설정', 'Y', '후결 허용 범위', 'SYSTEM'),
('APV_VIEW_TM', '참조 열람 시기', 'Y', '참조자 열람 시기', 'SYSTEM'),
('APV_EDIT_PERM', '내용 수정 권한', 'Y', '결재 중 내용 수정 권한', 'SYSTEM'),
('APV_CNCL_ACT', '기안 취소 처리', 'Y', '기안 취소 시 처리 방법', 'SYSTEM'),
('APV_LINE_CHG', '결재선 변경 권한', 'Y', '결재선 변경 권한 범위', 'SYSTEM')
ON CONFLICT (GRP_CD) DO NOTHING;

-- ============================================================================
-- 2. 공통코드 상세 추가 (TBL_COM_CD_DTL)
-- ============================================================================

-- 보안 등급 (APV_SEC_GRD)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_SEC_GRD', 'S', 'S등급', 'Grade S', 1, 'Y', 'SYSTEM'),
('APV_SEC_GRD', 'A', 'A등급', 'Grade A', 2, 'Y', 'SYSTEM'),
('APV_SEC_GRD', 'B', 'B등급', 'Grade B', 3, 'Y', 'SYSTEM'),
('APV_SEC_GRD', 'C', 'C등급', 'Grade C', 4, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 지연 문서 표시 (APV_DELAY)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_DELAY', '3D', '3일 후', 'After 3 days', 1, 'Y', 'SYSTEM'),
('APV_DELAY', '7D', '7일 후', 'After 7 days', 2, 'Y', 'SYSTEM'),
('APV_DELAY', '15D', '15일 후', 'After 15 days', 3, 'Y', 'SYSTEM'),
('APV_DELAY', 'N', '표시 안 함', 'None', 4, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 문서번호 약칭/소속 (APV_SERIAL_TYP)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_SERIAL_TYP', 'D', '등록자 소속명', 'Drafter Dept', 1, 'Y', 'SYSTEM'),
('APV_SERIAL_TYP', 'A', '약칭', 'Abbreviation', 2, 'Y', 'SYSTEM'),
('APV_SERIAL_TYP', 'B', '둘 다 사용', 'Both', 3, 'Y', 'SYSTEM'),
('APV_SERIAL_TYP', 'N', '둘 다 사용 안 함', 'None', 4, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 문서번호 날짜형식 (APV_DT_FMT)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_DT_FMT', 'YYYYMMDD', '연월일 8자 (YYYYMMDD)', 'YYYYMMDD', 1, 'Y', 'SYSTEM'),
('APV_DT_FMT', 'YYMMDD', '연월일 6자 (YYMMDD)', 'YYMMDD', 2, 'Y', 'SYSTEM'),
('APV_DT_FMT', 'YYYYMM', '연월 6자 (YYYYMM)', 'YYYYMM', 3, 'Y', 'SYSTEM'),
('APV_DT_FMT', 'YYMM', '연월 4자 (YYMM)', 'YYMM', 4, 'Y', 'SYSTEM'),
('APV_DT_FMT', 'YYYY', '연 4자 (YYYY)', 'YYYY', 5, 'Y', 'SYSTEM'),
('APV_DT_FMT', 'YY', '연 2자 (YY)', 'YY', 6, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- SMS 전송 방법 (APV_SMS_MTD)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_SMS_MTD', 'S', '분할 발송', 'Split', 1, 'Y', 'SYSTEM'),
('APV_SMS_MTD', 'L', '장문 발송 (LMS)', 'LMS', 2, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 대결 설정 (APV_SUBST)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_SUBST', 'F', '전체 허용', 'Full', 1, 'Y', 'SYSTEM'),
('APV_SUBST', 'P', '직전 결재자에게만 허용', 'Previous Only', 2, 'Y', 'SYSTEM'),
('APV_SUBST', 'N', '사용 안 함', 'None', 3, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 후결 설정 (APV_DEFER)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_DEFER', 'F', '전체 허용', 'Full', 1, 'Y', 'SYSTEM'),
('APV_DEFER', 'P', '직전 결재자에게만 허용', 'Previous Only', 2, 'Y', 'SYSTEM'),
('APV_DEFER', 'N', '사용 안 함', 'None', 3, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 참조 열람 시기 (APV_VIEW_TM)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_VIEW_TM', 'S', '결재 시작', 'On Start', 1, 'Y', 'SYSTEM'),
('APV_VIEW_TM', 'C', '결재 완료', 'On Complete', 2, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 내용 수정 권한 (APV_EDIT_PERM)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_EDIT_PERM', 'B', '기안자 및 결재자 허용', 'Both', 1, 'Y', 'SYSTEM'),
('APV_EDIT_PERM', 'D', '기안자만 허용', 'Drafter Only', 2, 'Y', 'SYSTEM'),
('APV_EDIT_PERM', 'N', '허용 안 함', 'None', 3, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 기안 취소 처리 (APV_CNCL_ACT)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_CNCL_ACT', 'R', '반려 처리', 'Reject', 1, 'Y', 'SYSTEM'),
('APV_CNCL_ACT', 'D', '문서 삭제', 'Delete', 2, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- 결재선 변경 권한 (APV_LINE_CHG)
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_LINE_CHG', 'N', '제한없이 변경 가능', 'No Limit', 1, 'Y', 'SYSTEM'),
('APV_LINE_CHG', 'R', '참조만 변경 가능', 'Reference Only', 2, 'Y', 'SYSTEM'),
('APV_LINE_CHG', 'F', '재무합의, 참조만 변경 가능', 'Finance & Ref', 3, 'Y', 'SYSTEM'),
('APV_LINE_CHG', 'P', '처리, 참조만 변경 가능', 'Process & Ref', 4, 'Y', 'SYSTEM')
ON CONFLICT (GRP_CD, DTL_CD) DO NOTHING;

-- ============================================================================
-- 3. TBL_APPROVAL_SETTING_M (전자결재 기본 설정 마스터)
-- ============================================================================

CREATE TABLE TBL_APPROVAL_SETTING_M (
    APV_SETTING_ID        BIGSERIAL PRIMARY KEY,
    COMPANY_ID            BIGINT NOT NULL REFERENCES TBL_COMPANY(COMPANY_ID),
    
    -- 보안 등급별 열람 설정 (TBL_POSITION.POS_LVL 참조)
    GRADE_A_POS_LVL       INTEGER,
    GRADE_B_POS_LVL       INTEGER,
    
    -- 지연 문서 표시 (APV_DELAY: 3D/7D/15D/N)
    DELAY_CD              VARCHAR(3) DEFAULT '7D',
    
    -- 문서 번호 설정
    COMPANY_CODE          VARCHAR(10),
    USE_COMPANY_CODE_YN   VARCHAR(1) DEFAULT 'Y',
    SERIAL_TYP_CD         VARCHAR(1) DEFAULT 'D',
    DT_FMT_CD             VARCHAR(10) DEFAULT 'YYYYMMDD',
    SERIAL_DIGIT          INTEGER DEFAULT 4,
    
    -- SMS 알림 설정
    SMS_YN                VARCHAR(1) DEFAULT 'Y',
    SMS_MTD_CD            VARCHAR(1) DEFAULT 'S',
    
    -- 결재 방식 설정 (Y/N)
    PRE_APV_YN            VARCHAR(1) DEFAULT 'N',
    AGR_FIRST_YN          VARCHAR(1) DEFAULT 'N',
    DELEGATION_YN         VARCHAR(1) DEFAULT 'N',
    SUBST_CD              VARCHAR(1) DEFAULT 'N',
    DEFER_CD              VARCHAR(1) DEFAULT 'N',
    ADDL_YN               VARCHAR(1) DEFAULT 'N',
    AGR_REJECT_YN         VARCHAR(1) DEFAULT 'N',
    APV_DELEGATE_YN       VARCHAR(1) DEFAULT 'N',
    
    -- 열람/수정 권한 설정
    VIEW_TM_CD            VARCHAR(1) DEFAULT 'C',
    EDIT_PERM_CD          VARCHAR(1) DEFAULT 'D',
    FILE_EDIT_YN          VARCHAR(1) DEFAULT 'Y',
    VIEW_DEPT_YN          VARCHAR(1) DEFAULT 'N',
    
    -- 기안 취소/의견 설정
    CNCL_ACT_CD           VARCHAR(1) DEFAULT 'D',
    OPINION_DEL_YN        VARCHAR(1) DEFAULT 'Y',
    
    -- 결재선 변경 권한 (APV_LINE_CHG: N/R/F/P)
    AGR_CHG_CD            VARCHAR(1) DEFAULT 'R',
    FIN_CHG_CD            VARCHAR(1) DEFAULT 'F',
    PRC_CHG_CD            VARCHAR(1) DEFAULT 'P',
    
    -- 보존 연한 만료 후 삭제
    EXPIRED_DEL_YN        VARCHAR(1) DEFAULT 'N',
    
    -- 감사 필드
    SAVE_DATE             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    SAVE_USER             VARCHAR(20),
    UPDATE_DATE           TIMESTAMPTZ,
    UPDATE_USER           VARCHAR(20),
    
    CONSTRAINT uq_approval_setting_company UNIQUE (COMPANY_ID)
);

COMMENT ON TABLE TBL_APPROVAL_SETTING_M IS '전자결재 기본 설정 마스터 (회사별 1건)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.APV_SETTING_ID IS '설정 ID';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.COMPANY_ID IS '회사 ID';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.GRADE_A_POS_LVL IS 'A등급 열람 가능 직위 레벨 (TBL_POSITION.POS_LVL)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.GRADE_B_POS_LVL IS 'B등급 열람 가능 직위 레벨 (TBL_POSITION.POS_LVL)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.DELAY_CD IS '지연 문서 표시 (APV_DELAY: 3D/7D/15D/N)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.COMPANY_CODE IS '문서번호 회사 코드';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.USE_COMPANY_CODE_YN IS '회사 코드 사용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.SERIAL_TYP_CD IS '문서번호 약칭/소속 (APV_SERIAL_TYP: D/A/B/N)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.DT_FMT_CD IS '문서번호 날짜형식 (APV_DT_FMT)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.SERIAL_DIGIT IS '일련번호 자릿수 (2/3/4)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.SMS_YN IS 'SMS 알림 사용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.SMS_MTD_CD IS 'SMS 전송 방법 (APV_SMS_MTD: S/L)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.PRE_APV_YN IS '선결재 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.AGR_FIRST_YN IS '합의/처리 먼저 결재 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.DELEGATION_YN IS '전결 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.SUBST_CD IS '대결 설정 (APV_SUBST: F/P/N)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.DEFER_CD IS '후결 설정 (APV_DEFER: F/P/N)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.ADDL_YN IS '후열 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.AGR_REJECT_YN IS '합의 반려 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.APV_DELEGATE_YN IS '결재 위임 기능 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.VIEW_TM_CD IS '참조 열람 시기 (APV_VIEW_TM: S/C)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.EDIT_PERM_CD IS '내용 수정 권한 (APV_EDIT_PERM: B/D/N)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.FILE_EDIT_YN IS '파일 추가/삭제 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.VIEW_DEPT_YN IS '열람 부서 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.CNCL_ACT_CD IS '기안 취소 처리 (APV_CNCL_ACT: R/D)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.OPINION_DEL_YN IS '결재 의견 삭제 허용 여부';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.AGR_CHG_CD IS '합의선 변경 권한 (APV_LINE_CHG)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.FIN_CHG_CD IS '재무합의선 변경 권한 (APV_LINE_CHG)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.PRC_CHG_CD IS '처리선 변경 권한 (APV_LINE_CHG)';
COMMENT ON COLUMN TBL_APPROVAL_SETTING_M.EXPIRED_DEL_YN IS '보존 연한 만료 후 삭제 허용 여부';

-- ============================================================================
-- 4. TBL_APPROVAL_ADMIN_M (전자결재 관리자 마스터)
-- ============================================================================

CREATE TABLE TBL_APPROVAL_ADMIN_M (
    APV_ADMIN_ID          BIGSERIAL PRIMARY KEY,
    COMPANY_ID            BIGINT NOT NULL REFERENCES TBL_COMPANY(COMPANY_ID),
    USER_ID               VARCHAR(20) NOT NULL REFERENCES TBL_USER(USER_ID),
    
    -- 권한 설정 (Y/N)
    ACTIVE_YN             VARCHAR(1) DEFAULT 'Y',
    MANAGE_ALL_DOCS_YN    VARCHAR(1) DEFAULT 'N',
    BACKUP_DOCS_YN        VARCHAR(1) DEFAULT 'N',
    
    -- 감사 필드
    SAVE_DATE             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    SAVE_USER             VARCHAR(20),
    UPDATE_DATE           TIMESTAMPTZ,
    UPDATE_USER           VARCHAR(20),
    
    CONSTRAINT uq_approval_admin_company_user UNIQUE (COMPANY_ID, USER_ID)
);

COMMENT ON TABLE TBL_APPROVAL_ADMIN_M IS '전자결재 관리자 마스터';
COMMENT ON COLUMN TBL_APPROVAL_ADMIN_M.APV_ADMIN_ID IS '관리자 ID';
COMMENT ON COLUMN TBL_APPROVAL_ADMIN_M.COMPANY_ID IS '회사 ID';
COMMENT ON COLUMN TBL_APPROVAL_ADMIN_M.USER_ID IS '사용자 ID';
COMMENT ON COLUMN TBL_APPROVAL_ADMIN_M.ACTIVE_YN IS '활성화 여부';
COMMENT ON COLUMN TBL_APPROVAL_ADMIN_M.MANAGE_ALL_DOCS_YN IS '전체 문서 설정 및 발표 권한';
COMMENT ON COLUMN TBL_APPROVAL_ADMIN_M.BACKUP_DOCS_YN IS '문서 백업 권한';

-- ============================================================================
-- 5. 인덱스 추가
-- ============================================================================

CREATE INDEX idx_apv_setting_company ON TBL_APPROVAL_SETTING_M (COMPANY_ID);
CREATE INDEX idx_apv_admin_company ON TBL_APPROVAL_ADMIN_M (COMPANY_ID);
CREATE INDEX idx_apv_admin_user ON TBL_APPROVAL_ADMIN_M (USER_ID);
