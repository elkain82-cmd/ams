-- 휴직자 목록/겹침 검증용 인덱스 보강 (설계 문서 추천)
-- ACTIVE 목록: END_DATE >= today 필터
CREATE INDEX idx_loa_company_enddate ON TBL_LEAVE_OF_ABSENCE(COMPANY_ID, END_DATE);
-- 사용자별 기간 겹침 체크
CREATE INDEX idx_loa_company_user ON TBL_LEAVE_OF_ABSENCE(COMPANY_ID, USER_ID);
