-- Performance Indexes
-- 컬럼명: 약어 통일 (NM, CD, DT, DTTM 등)

-- ======================================
-- 1. 사용자 (TBL_USER)
-- ======================================

CREATE INDEX idx_user_company_id ON TBL_USER(COMPANY_ID);
CREATE INDEX idx_user_user_id ON TBL_USER(USER_ID);
CREATE INDEX idx_user_email ON TBL_USER(USER_EMAIL);
CREATE INDEX idx_user_emp_no ON TBL_USER(EMP_NO);
CREATE INDEX idx_user_dept_id ON TBL_USER(DEPT_ID);
CREATE INDEX idx_user_status ON TBL_USER(USER_STATUS_CD);
CREATE INDEX idx_user_postcode ON TBL_USER(POST_CD);

-- ======================================
-- 2. 부서 (TBL_DEPARTMENT)
-- ======================================

CREATE INDEX idx_department_parent_id ON TBL_DEPARTMENT(PARENT_DEPT_ID);
CREATE INDEX idx_department_manager_id ON TBL_DEPARTMENT(MANAGER_ID);
CREATE INDEX idx_department_path ON TBL_DEPARTMENT(DEPTH_PATH);
CREATE INDEX idx_department_company_id ON TBL_DEPARTMENT(COMPANY_ID);

-- ======================================
-- 3. 메일 (TBL_MAIL)
-- ======================================

CREATE INDEX idx_mail_sender_id ON TBL_MAIL(SND_USER_ID);
CREATE INDEX idx_mail_sent_at ON TBL_MAIL(SENT_DTTM DESC);

-- ======================================
-- 4. 메일 수신자 (TBL_MAIL_RECIPIENT)
-- ======================================

CREATE INDEX idx_mail_recipient_user_id ON TBL_MAIL_RECIPIENT(RCP_USER_ID, IS_READ);
CREATE INDEX idx_mail_recipient_folder_id ON TBL_MAIL_RECIPIENT(FOLDER_ID);
CREATE INDEX idx_mail_recipient_mail_id ON TBL_MAIL_RECIPIENT(MAIL_ID);

-- ======================================
-- 5. 전자결재 문서 (TBL_APPROVAL_DOCUMENT)
-- ======================================

CREATE INDEX idx_approval_document_drafter_id ON TBL_APPROVAL_DOCUMENT(DRFTR_ID, DOC_STATUS_CD);
CREATE INDEX idx_approval_document_company_doc_no ON TBL_APPROVAL_DOCUMENT(COMPANY_ID, DOC_NO);
CREATE INDEX idx_approval_document_save_date ON TBL_APPROVAL_DOCUMENT(SAVE_DATE DESC);

-- ======================================
-- 6. 전자결재선 (TBL_APPROVAL_LINE)
-- ======================================

CREATE INDEX idx_approval_line_approver_id ON TBL_APPROVAL_LINE(APPROVER_ID, STATUS_CD);
CREATE INDEX idx_approval_line_document_id ON TBL_APPROVAL_LINE(APV_DOC_ID, SORT_ORD);

-- ======================================
-- 7. 근태 기록 (TBL_ATTENDANCE_RECORD)
-- ======================================

CREATE INDEX idx_attendance_record_user_id_date ON TBL_ATTENDANCE_RECORD(USER_ID, WORK_DT);
CREATE INDEX idx_attendance_record_work_date ON TBL_ATTENDANCE_RECORD(WORK_DT);

-- ======================================
-- 8. 휴가 신청 (TBL_LEAVE_REQUEST)
-- ======================================

CREATE INDEX idx_leave_request_user_id ON TBL_LEAVE_REQUEST(USER_ID, START_DT, END_DT);
CREATE INDEX idx_leave_request_status ON TBL_LEAVE_REQUEST(REQ_STATUS_CD);

-- ======================================
-- 9. 일정 (TBL_EVENT)
-- ======================================

CREATE INDEX idx_event_calendar_id ON TBL_EVENT(CAL_ID, START_DTTM);
CREATE INDEX idx_event_creator_id ON TBL_EVENT(CREATOR_ID);
CREATE INDEX idx_event_start_datetime ON TBL_EVENT(START_DTTM);

-- ======================================
-- 10. 알림 (TBL_NOTIFICATION)
-- ======================================

CREATE INDEX idx_notification_user_id ON TBL_NOTIFICATION(USER_ID, IS_READ, SAVE_DATE DESC);

-- ======================================
-- 11. 사용자 디바이스 (TBL_USER_DEVICE)
-- ======================================

CREATE INDEX idx_user_device_user_id ON TBL_USER_DEVICE(USER_ID);
CREATE INDEX idx_user_device_fcm_token ON TBL_USER_DEVICE(FCM_TOKEN);

-- ======================================
-- 12. 게시판 (TBL_BOARD)
-- ======================================

CREATE INDEX idx_board_company_id ON TBL_BOARD(COMPANY_ID);

-- ======================================
-- 13. 게시글 (TBL_POST)
-- ======================================

CREATE INDEX idx_post_board_id ON TBL_POST(BOARD_ID, SAVE_DATE DESC);
CREATE INDEX idx_post_author_id ON TBL_POST(AUTHOR_ID);

-- ======================================
-- 14. 공통코드 (TBL_COM_CD_DTL)
-- ======================================

CREATE INDEX idx_com_cd_dtl_grp_cd ON TBL_COM_CD_DTL(GRP_CD);
CREATE INDEX idx_com_cd_dtl_use_yn ON TBL_COM_CD_DTL(USE_YN);
CREATE INDEX idx_com_cd_dtl_dtl_cd ON TBL_COM_CD_DTL(DTL_CD);

-- ======================================
-- 15. HR 설정 관련
-- ======================================

CREATE INDEX idx_work_status_company ON TBL_WORK_STATUS(COMPANY_ID);
CREATE INDEX idx_company_holiday_company ON TBL_COMPANY_HOLIDAY(COMPANY_ID);
CREATE INDEX idx_work_location_company ON TBL_WORK_LOCATION(COMPANY_ID);
CREATE INDEX idx_daily_work_rule_company ON TBL_DAILY_WORK_RULE(COMPANY_ID);
CREATE INDEX idx_break_time_rule ON TBL_BREAK_TIME(DAY_WORK_RULE_ID);
CREATE INDEX idx_overtime_rule_rule ON TBL_OVERTIME_RULE(DAY_WORK_RULE_ID);
CREATE INDEX idx_leave_type_company ON TBL_LEAVE_TYPE(COMPANY_ID);

-- 월별 기준근무시간 / 국가 공휴일 (V4/V5 통합)
CREATE INDEX idx_month_std_hr_company_year ON TBL_MONTH_STD_HR(COMPANY_ID, STD_HR_YEAR);
CREATE INDEX idx_national_holiday_date ON TBL_NATIONAL_HOLIDAY(HOLIDAY_DATE);

-- 임직원 휴가 / 휴가 이력 로그 (V8 통합)
CREATE INDEX idx_employee_leave_company_user_attr ON TBL_EMPLOYEE_LEAVE (COMPANY_ID, USER_ID, ATTR_YEAR);
CREATE INDEX idx_employee_leave_lv_typ ON TBL_EMPLOYEE_LEAVE (LV_TYP_ID);
CREATE INDEX idx_employee_leave_log_user_dt ON TBL_EMPLOYEE_LEAVE_LOG (USER_ID, EVENT_DT);
CREATE INDEX idx_employee_leave_log_company_event ON TBL_EMPLOYEE_LEAVE_LOG (COMPANY_ID, EVENT_TYP_CD);

-- ======================================
-- 16. 배치 작업
-- ======================================

CREATE INDEX idx_batch_job_execution_company ON TBL_BATCH_JOB_EXECUTION(COMPANY_ID);
CREATE INDEX idx_batch_job_execution_status ON TBL_BATCH_JOB_EXECUTION(STATUS_CD);
CREATE INDEX idx_batch_job_execution_started_at ON TBL_BATCH_JOB_EXECUTION(STARTED_AT);
CREATE INDEX idx_batch_job_execution_job_company_bizdate_status ON TBL_BATCH_JOB_EXECUTION (JOB_NAME, COMPANY_ID, BUSINESS_DATE, STATUS_CD);
CREATE INDEX idx_batch_job_detail_execution ON TBL_BATCH_JOB_DETAIL(BAT_JOB_EXE_ID);
CREATE INDEX idx_batch_job_detail_status ON TBL_BATCH_JOB_DETAIL(STATUS_CD);

-- ======================================
-- 16. 메일 서버 연동관련
-- ======================================
-- Mail 인덱스
CREATE INDEX idx_mail_account_id ON TBL_MAIL(MAIL_ACCOUNT_ID);

-- Mail Account 인덱스
CREATE INDEX idx_mail_account_user_id ON TBL_MAIL_ACCOUNT(USER_ID, IS_ACTIVE);
CREATE INDEX idx_mail_account_email ON TBL_MAIL_ACCOUNT(EMAIL);
CREATE INDEX idx_mail_account_default ON TBL_MAIL_ACCOUNT(USER_ID, IS_DEFAULT) WHERE IS_DEFAULT = TRUE;

