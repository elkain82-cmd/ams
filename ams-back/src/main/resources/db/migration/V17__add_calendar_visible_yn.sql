-- 캘린더 설정 화면의 "노출 여부"(사용/미사용) 저장용
ALTER TABLE TBL_CALENDAR
    ADD COLUMN IF NOT EXISTS VISIBLE_YN CHAR(1) NOT NULL DEFAULT 'Y';

COMMENT ON COLUMN TBL_CALENDAR.VISIBLE_YN IS '캘린더 노출 여부 (Y/N). 월/주 뷰에서 해당 캘린더 일정 표시 여부';
