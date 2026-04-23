-- ======================================
-- 휴가 현황 + 배치 이력 데이터 초기화
-- FK로 참조되는 테이블은 한 번에 TRUNCATE (자식, 부모 동시)
-- ======================================

-- 1) 휴가 로그 + 휴가 현황 (한 번에: 로그가 LEAVE 참조)
TRUNCATE TABLE TBL_EMPLOYEE_LEAVE_LOG, TBL_EMPLOYEE_LEAVE;

-- 2) 배치 상세 + 배치 실행 이력 (한 번에: DETAIL이 EXECUTION 참조)
TRUNCATE TABLE TBL_BATCH_JOB_DETAIL, TBL_BATCH_JOB_EXECUTION;

-- (선택) 연차 잔여 집계 테이블을 쓰는 경우만
-- TRUNCATE TABLE TBL_LEAVE_BALANCE;

-- (선택) 휴가 신청 이력까지 비울 경우만
-- TRUNCATE TABLE TBL_EMPLOYEE_LEAVE_LOG;  -- 이미 위에서 처리
-- TRUNCATE TABLE TBL_LEAVE_REQUEST;
