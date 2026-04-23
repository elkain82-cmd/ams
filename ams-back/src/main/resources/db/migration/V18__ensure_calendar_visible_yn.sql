-- Safety migration: ensure calendar visibility column exists.
-- Why: Some environments have schema_history at 17 but TBL_CALENDAR is missing VISIBLE_YN.
ALTER TABLE TBL_CALENDAR
    ADD COLUMN IF NOT EXISTS VISIBLE_YN CHAR(1) NOT NULL DEFAULT 'Y';

COMMENT ON COLUMN TBL_CALENDAR.VISIBLE_YN IS '캘린더 노출 여부 (Y/N). 월/주 뷰에서 해당 캘린더 일정 표시 여부';

