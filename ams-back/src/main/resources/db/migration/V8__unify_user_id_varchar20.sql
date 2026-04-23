-- V8: USER_ID 컬럼 크기 통일 (VARCHAR(50) → VARCHAR(20))
-- 작성일: 2026-02-19
-- 설명: 모든 테이블의 USER_ID 컬럼을 VARCHAR(20)으로 통일하여 일관성 확보

-- =====================================================
-- 1. TBL_USER의 USER_ID 크기 변경
-- =====================================================
ALTER TABLE TBL_USER ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 2. 인증 관련 테이블
-- =====================================================
ALTER TABLE TBL_REFRESH_TOKEN ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- TBL_USER_ROLE은 FK로 자동으로 변경됨

-- =====================================================
-- 3. 부서 관리자
-- =====================================================
ALTER TABLE TBL_DEPARTMENT ALTER COLUMN MANAGER_ID TYPE VARCHAR(20);

-- =====================================================
-- 4. 메일 관련 테이블
-- =====================================================
ALTER TABLE TBL_MAIL_ACCOUNT ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_MAIL_FOLDER ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_MAIL ALTER COLUMN SND_USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_MAIL_RECIPIENT ALTER COLUMN RCP_USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 5. 전자결재
-- =====================================================
ALTER TABLE TBL_APPROVAL_FORM ALTER COLUMN CREATED_BY TYPE VARCHAR(20);
ALTER TABLE TBL_APPROVAL_DOCUMENT ALTER COLUMN DRFTR_ID TYPE VARCHAR(20);
ALTER TABLE TBL_APPROVAL_LINE ALTER COLUMN APPROVER_ID TYPE VARCHAR(20);

-- =====================================================
-- 6. 근태 및 휴가
-- =====================================================
ALTER TABLE TBL_ATTENDANCE_RECORD ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_LEAVE_REQUEST ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_EMPLOYEE_LEAVE ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_EMPLOYEE_LEAVE_LOG ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 7. 알림 및 디바이스
-- =====================================================
ALTER TABLE TBL_NOTIFICATION ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_USER_DEVICE ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 8. 연락처
-- =====================================================
ALTER TABLE TBL_CONTACT ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 9. 캘린더
-- =====================================================
ALTER TABLE TBL_CALENDAR ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_EVENT ALTER COLUMN CREATOR_ID TYPE VARCHAR(20);
ALTER TABLE TBL_EVENT_ATTENDEE ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 10. 휴직 관련 (V5에서 추가)
-- =====================================================
ALTER TABLE TBL_LEAVE_OF_ABSENCE ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 11. 휴가 촉진 (V4에서 추가)
-- =====================================================
ALTER TABLE TBL_LEAVE_PROMOTION ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 12. 근무계획 (V7에서 추가)
-- =====================================================
ALTER TABLE TBL_WP_OVERRIDE ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_SHIFT_TEAM_USER ALTER COLUMN USER_ID TYPE VARCHAR(20);
ALTER TABLE TBL_WP_MONTH_STATUS ALTER COLUMN CFM_USER TYPE VARCHAR(20);

-- =====================================================
-- 13. 게시판 (TBL_POST)
-- =====================================================
ALTER TABLE TBL_POST ALTER COLUMN AUTHOR_ID TYPE VARCHAR(20);

-- =====================================================
-- 14. 배치 작업 상세 (TBL_BATCH_JOB_DETAIL)
-- =====================================================
ALTER TABLE TBL_BATCH_JOB_DETAIL ALTER COLUMN USER_ID TYPE VARCHAR(20);

-- =====================================================
-- 완료 메시지
-- =====================================================
-- 모든 USER_ID 컬럼이 VARCHAR(20)으로 통일되었습니다.
