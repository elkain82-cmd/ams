-- =============================================================================
-- TBL_POST: 즐겨찾기(IS_FAVORITE)
-- IS_PINNED(상단 고정)는 V1에 이미 있으므로 본 스크립트에서 변경하지 않음.
-- 이전에 IS_IMPORTANT만 적용된 DB는 컬럼명을 IS_FAVORITE로 통일
-- =============================================================================

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'tbl_post' AND column_name = 'is_important'
  ) THEN
    ALTER TABLE TBL_POST RENAME COLUMN IS_IMPORTANT TO IS_FAVORITE;
  END IF;
END $$;

ALTER TABLE TBL_POST
    ADD COLUMN IF NOT EXISTS IS_FAVORITE BOOLEAN NOT NULL DEFAULT FALSE;

COMMENT ON COLUMN TBL_POST.IS_FAVORITE IS '즐겨찾기 여부';

DROP INDEX IF EXISTS idx_post_board_pinned_save_date;
DROP INDEX IF EXISTS idx_post_board_list_sort;

CREATE INDEX IF NOT EXISTS idx_post_board_list_sort
    ON TBL_POST (BOARD_ID, IS_PINNED DESC, IS_FAVORITE DESC, SAVE_DATE DESC);

-- =============================================================================
-- 게시글 댓글 (기존 V17 병합)
-- =============================================================================

CREATE TABLE IF NOT EXISTS TBL_POST_COMMENT (
    POST_CMT_ID BIGSERIAL PRIMARY KEY,
    POST_ID     BIGINT      NOT NULL REFERENCES TBL_POST (POST_ID) ON DELETE CASCADE,
    AUTHOR_ID   VARCHAR(20) NOT NULL REFERENCES TBL_USER (USER_ID),
    CMT_CONTENT TEXT        NOT NULL,
    SAVE_DATE   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE TBL_POST_COMMENT IS '게시글 댓글';
COMMENT ON COLUMN TBL_POST_COMMENT.POST_CMT_ID IS '댓글 ID';
COMMENT ON COLUMN TBL_POST_COMMENT.POST_ID IS '게시글 ID';
COMMENT ON COLUMN TBL_POST_COMMENT.AUTHOR_ID IS '작성자 사용자 ID';
COMMENT ON COLUMN TBL_POST_COMMENT.CMT_CONTENT IS '댓글 내용';
COMMENT ON COLUMN TBL_POST_COMMENT.SAVE_DATE IS '등록일시';

CREATE INDEX IF NOT EXISTS idx_post_comment_post_save ON TBL_POST_COMMENT (POST_ID, SAVE_DATE ASC);
