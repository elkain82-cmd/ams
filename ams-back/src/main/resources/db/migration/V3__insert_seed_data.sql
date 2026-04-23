-- Seed Data for Ams
-- MES 공통코드 구조 적용
-- 컬럼명: 약어 통일 (NM, CD, DT, DTTM 등)

-- ======================================
-- 1. 회사 데이터
-- ======================================

INSERT INTO TBL_COMPANY (COMPANY_NM, COMPANY_CD, COMPANY_ADDR, COMPANY_PHONE, COMPANY_EMAIL, IS_ACTIVE, SAVE_USER) VALUES
('한영디에스', 'HYDS', '서울특별시 강서구 공항대로 103', '02-2666-7730', 'admin@hyds.com', TRUE, 'SYSTEM');

-- ======================================
-- 2. 직위 (1등급이 최상위)
-- ======================================

INSERT INTO TBL_POSITION (COMPANY_ID, POS_NM, POS_LVL, SAVE_USER) VALUES
(1, '대표이사', 1, 'SYSTEM'),
(1, '부사장', 2, 'SYSTEM'),
(1, '전무', 3, 'SYSTEM'),
(1, '상무', 3, 'SYSTEM'),
(1, '이사', 3, 'SYSTEM'),
(1, '부장', 4, 'SYSTEM'),
(1, '차장', 4, 'SYSTEM'),
(1, '과장', 4, 'SYSTEM'),
(1, '대리', 5, 'SYSTEM'),
(1, '프로', 5, 'SYSTEM');

-- ======================================
-- 3. 직무
-- ======================================

INSERT INTO TBL_DUTY (COMPANY_ID, DUTY_NM, SORT_ORD, SAVE_USER) VALUES
(1, '기획', 1, 'SYSTEM'),
(1, '관리', 2, 'SYSTEM'),
(1, '영업', 3, 'SYSTEM'),
(1, '생산', 4, 'SYSTEM'),
(1, '기능', 5, 'SYSTEM'),
(1, '시스템 운영', 6, 'SYSTEM');

-- ======================================
-- 4. 근로형태
-- ======================================

INSERT INTO TBL_WORK_TYPE (COMPANY_ID, WORK_TYP_NM, WORK_TYP_CD, CATEGORY, WORK_TYP_DESC, STD_WORK_HR, IS_DEFAULT, IS_ACTIVE, SORT_ORD, SAVE_USER) VALUES
(1, '일반직', 'G', 'WEEKLY', '주간 반복형 정규 근무', 8.0, TRUE, TRUE, 1, 'SYSTEM'),
(1, '연구직', 'N', 'FLEX', '선택적 근로시간제', 8.0, FALSE, TRUE, 2, 'SYSTEM'),
(1, '임원', 'C', 'NO_MGMT', '근무시간관리 대상 제외', 8.0, FALSE, TRUE, 3, 'SYSTEM'),
(1, '교대근무', 'P', 'SHIFT', '교대 근무', 12.0, FALSE, TRUE, 4, 'SYSTEM');

-- 기존 근로형태에 대해 정책 행 1개씩 생성 (모두 NULL, 추후 수정 시 채움)
INSERT INTO TBL_WORK_TYPE_POLICY (WORK_TYP_ID)
SELECT WORK_TYP_ID FROM TBL_WORK_TYPE
WHERE NOT EXISTS (
    SELECT 1 FROM TBL_WORK_TYPE_POLICY P WHERE P.WORK_TYP_ID = TBL_WORK_TYPE.WORK_TYP_ID
);

-- ======================================
-- 5. 부서 (조직도)
-- ======================================

-- 최상위 조직
INSERT INTO TBL_DEPARTMENT (COMPANY_ID, PARENT_DEPT_ID, DEPT_NM, DEPT_CD, SORT_ORD, DEPTH, DEPTH_PATH, SAVE_USER) VALUES
(1, NULL, '한영디에스', 'ROOT', 0, 0, '/1/', 'SYSTEM');

-- 1차 하위 조직
INSERT INTO TBL_DEPARTMENT (COMPANY_ID, PARENT_DEPT_ID, DEPT_NM, DEPT_CD, SORT_ORD, DEPTH, DEPTH_PATH, SAVE_USER) VALUES
(1, 1, 'ITO 사업부', 'ITO', 1, 1, '/1/2/', 'SYSTEM'),
(1, 1, '연구소', 'LAP', 2, 1, '/1/3/', 'SYSTEM'),
(1, 2, '한샘 ITO 운영 사업부', 'ITO_HS', 1, 2, '/1/2/4/', 'SYSTEM'),
(1, 2, '삼성SDI 운영 사업부', 'ITO_SDI', 2, 2, '/1/2/5/', 'SYSTEM'),
(1, 4, '운영팀', 'ITO_HS_OP', 1, 3, '/1/2/4/6/', 'SYSTEM'),
(1, 5, 'A팀', 'ITO_SDI_A', 2, 3, '/1/2/5/7/', 'SYSTEM'),
(1, 5, 'B팀', 'ITO_SDI_B', 3, 3, '/1/2/5/8/', 'SYSTEM'),
(1, 5, 'C팀', 'ITO_SDI_C', 4, 3, '/1/2/5/9/', 'SYSTEM'),
(1, 5, 'D팀', 'ITO_SDI_D', 5, 3, '/1/2/5/10/', 'SYSTEM');

-- ======================================
-- 6. 역할
-- ======================================

INSERT INTO TBL_ROLE (COMPANY_ID, ROLE_NM, ROLE_DESC, SAVE_USER) VALUES
(1, 'ROLE_ADMIN', '시스템 관리자', 'SYSTEM'),
(1, 'ROLE_HR_MANAGER', 'HR 관리자', 'SYSTEM'),
(1, 'ROLE_USER', '일반 사용자', 'SYSTEM');

-- ======================================
-- 7. 사용자 (비밀번호: password123, BCrypt)
-- ======================================

-- 이미지 시드 기준 27명. 부서: 1 한영디에스, 3 연구소, 4 한샘 ITO, 5 삼성SDI, 6 운영팀, 7 A팀, 8 B팀, 9 C팀, 10 D팀
-- 직위: 1 대표이사, 2 부사장, 6 부장, 7 차장, 8 과장/팀장, 9 대리, 10 프로. 근로: 1 정규직, 3 임원·고문, 4 교대
-- 직무: 1 기획, 2 관리, 5 기능(개발), 6 시스템 운영
INSERT INTO TBL_USER (COMPANY_ID, USER_ID, LOGIN_PWD, USER_NM, USER_EMAIL, USER_PHONE, USER_HP, EMP_NO, DEPT_ID, POSITION_ID, DUTY_ID, WORK_TYPE_ID, JOIN_DATE, BIRTH_DATE, USER_STATUS_CD, POST_CD, ADDR, SAVE_USER) VALUES
(1, 'hyp6511', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '황영포', 'hyp6511@naver.com', '01025528287', '010-2552-8287', '2021A001', 1, 1, 2, 3, '2021-07-01', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'dain21c', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '류성수', 'dain21c@naver.com', NULL, '010-9001-7969', '2021A018', 4, 6, 2, 1, '2021-12-01', '1977-10-20', 'ACTIVE', '14103', '경기 안양시 동안구 귀인로 210 (평촌동, 귀인마을현대홈타운) 204동 101호', 'SYSTEM'),
(1, 'nkjin', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '남경진', 'nkjin@naver.com', NULL, '010-3581-2757', '2023A002', 5, 2, 2, 3, '2023-05-02', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'hmgcin', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '홍민기', 'min-gya@hanmail.net', NULL, '010-9963-7484', '2021A016', 6, 9, 6, 1, '2021-10-01', '1990-06-12', 'ACTIVE', '05306', '서울 강동구 상암로41길 45 (천호동, 동구햇살아파트) 905호', 'SYSTEM'),
(1, 'modame_00', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '강성애', 'modame_00@naver.com', NULL, '010-8593-0373', '2023A013', 5, 10, 6, 1, '2023-08-17', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'joubabo', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '김동원', NULL, NULL, '010-4487-4748', '2024A004', 9, 10, NULL, 4, '2024-04-11', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'ksyoung24', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '김수영', 'ksyoung24@nate.com', NULL, '010-6515-2286', '2023A015', 3, 2, 1, 3, '2023-05-02', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'wsooook', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '김인혁', NULL, NULL, NULL, '2023A018', 9, 10, 6, 4, '2023-10-04', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'jykim', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '김주용', 'kkamary@gmail.com', NULL, '010-4645-3418', '2021A006', 6, 7, 5, 1, '2021-07-01', '1977-10-27', 'ACTIVE', '03710', '서울 서대문구 가재울로 45 (남가좌동, 남가좌동현대아파트) 107-1008', 'SYSTEM'),
(1, 'kim05hy31', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '김하영', 'kim05hy31@naver.com', '010-9034-4977', '010-9034-4977', '2023A017', 9, 10, 6, 4, '2023-09-04', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'limegrey876', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '류지혜', 'limegrey876@gmail.com', NULL, '010-5474-6830', '2023A008', 10, 10, 6, 4, '2023-05-02', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'king_pmh', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '박민호', 'king.pmh@naver.com', NULL, '010-8574-0402', '2023A003', 8, 10, 6, 4, '2023-05-02', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, '96qkrwlgh', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '박지호', '96qkrwlgh@gmail.com', NULL, '010-2930-5363', '2023A020', 10, 10, 6, 4, '2023-11-01', '1996-08-29', 'ACTIVE', '31091', '충청남도 천안시 서북구 백석동 1193 (백석더샵아파트)', 'SYSTEM'),
(1, 'tmdcjf5253', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '신승철', 'tmdcjf5253@gmail.com', NULL, '010-2714-5293', '2024A008', 6, 10, 6, 1, '2024-11-04', '1995-10-27', 'ACTIVE', '03454', '서울 은평구 은평로 102 (응암동) 518호(오픈하우스 응암역점)', 'SYSTEM'),
(1, 'hsshin', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '신현수', 'skfnfk3@naver.com', NULL, '010-5050-6522', '2021A012', 6, 8, 6, 1, '2021-07-01', '1986-02-15', 'ACTIVE', '03938', '서울 마포구 모래내로1길 4 (성산동, 마포상암시티프라디움리버)', 'SYSTEM'),
(1, 'lovely1214', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '양선우', 'lovely1214@naver.com', NULL, '010-4567-6093', '2024A001', 10, 10, 6, 4, '2024-01-03', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'ssuh90', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '양수혁', NULL, NULL, '010-8770-6247', '2024A005', 8, 10, NULL, 4, '2024-09-09', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'iwoh', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '오임원', 'elkain82@naver.com', NULL, '010-4590-5200', '2021A010', 6, 7, NULL, 1, '2021-07-01', '1982-01-15', 'ACTIVE', '21667', '인천 남동구 논고개로68번길 34 (논현동, 논현센트럴뷰) 401동 301호', 'SYSTEM'),
(1, 'ga_hee3230', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '이가회', NULL, NULL, '010-8215-3430', '2024A009', 8, 10, NULL, 4, '2024-11-04', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'salla1994sm', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '이상민', 'salla1994sm@gmail.com', NULL, '010-6637-3825', '2022A005', 6, 9, 6, 1, '2022-09-01', '1994-01-13', 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'shlim4915', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '임승헌', 'shlim4915@gmail.com', NULL, '010-3503-4915', '2022A002', 6, 9, 6, 1, '2022-01-03', '1993-06-18', 'ACTIVE', '10592', '경기 고양시 덕양구 삼송로 240 (삼송동, 힐스테이트 삼송역스칸센)', 'SYSTEM'),
(1, 'awwaa8', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '하용운', NULL, NULL, NULL, '2023A019', 7, 10, 6, 4, '2023-10-04', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'hgm4406', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '허광무', 'hgm4406@naver.com', NULL, '010-5328-9739', '2023A010', 7, 10, 6, 4, '2023-07-03', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM'),
(1, 'shhwang', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '황선헌', 'learningmind@naver.com', NULL, '010-8258-1815', '2021A008', 6, 6, NULL, 1, '2021-07-01', '1970-02-25', 'ACTIVE', '05023', '서울 광진구 자양로23가길 31 (구의동, e-환한세상) B동 202호', 'SYSTEM'),
(1, 'soonpower7', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '황순현', 'soonpower7@naver.com', NULL, '010-2421-0769', '2024A007', 6, 8, 6, 1, '2024-11-01', NULL, 'ACTIVE', '03336', '서울 은평구 연서로19길 7 (갈현동, 청구빌라)', 'SYSTEM'),
(1, 'ayryu2005', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '류아영', 'ayryu2005@gmail.com', NULL, '010-4065-3136', '2022A001', 6, 9, 5, 1, '2022-01-03', '1995-01-25', 'ACTIVE', '03439', '서울 은평구 신사동 237-32 101호', 'SYSTEM'),
(1, 'hgssgh123', '$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6', '창중섭', NULL, NULL, '010-5441-6943', '2024A006', 7, 10, NULL, 4, '2024-09-09', NULL, 'ACTIVE', NULL, NULL, 'SYSTEM');

-- 조직장 설정 (대표이사=hyp6511, 한샘ITO=dain21c, 삼성SDI=nkjin)
UPDATE TBL_DEPARTMENT SET MANAGER_ID = 'hyp6511' WHERE DEPT_ID = 1;
UPDATE TBL_DEPARTMENT SET MANAGER_ID = 'dain21c' WHERE DEPT_ID = 4;
UPDATE TBL_DEPARTMENT SET MANAGER_ID = 'nkjin' WHERE DEPT_ID = 5;

-- 사용자-역할: hyp6511,dain21c,nkjin,hmgcin 관리자(ROLE_ADMIN+ROLE_USER), 나머지 일반(ROLE_USER)
INSERT INTO TBL_USER_ROLE (USER_ID, ROLE_ID) VALUES
('hyp6511', 1), ('hyp6511', 3), ('dain21c', 1), ('dain21c', 3), ('nkjin', 1), ('nkjin', 3), ('hmgcin', 1), ('hmgcin', 3),
('modame_00', 3), ('joubabo', 3), ('ksyoung24', 3), ('wsooook', 3), ('jykim', 3), ('kim05hy31', 3), ('limegrey876', 3), ('king_pmh', 3), ('96qkrwlgh', 3), ('tmdcjf5253', 3), ('hsshin', 3), ('lovely1214', 3), ('ssuh90', 3), ('iwoh', 3), ('ga_hee3230', 3), ('salla1994sm', 3), ('shlim4915', 3), ('awwaa8', 3), ('hgm4406', 3), ('shhwang', 3), ('soonpower7', 3), ('ayryu2005', 3), ('hgssgh123', 3);

-- ======================================
-- 8. 휴가 유형
-- ======================================

-- 휴가 유형 (V7 통합: LV_TYP_NM, CREATION_REQ_YN, TIME_LEAVE_MIN_UNIT_HR)
INSERT INTO TBL_LEAVE_TYPE (COMPANY_ID, LV_TYP_NM, IS_ACTIVE, DEDUCT_ANNUAL, CREATION_REQ_YN, TIME_LEAVE_MIN_UNIT_HR, IS_EDITABLE, SAVE_USER) VALUES
(1, '연차',   TRUE,  TRUE,  'Y', 0,   FALSE, 'SYSTEM'),
(1, '포상',   TRUE,  FALSE, 'Y', 0,   FALSE, 'SYSTEM'),
(1, '경조사', TRUE,  FALSE, 'N', 0,   TRUE,  'SYSTEM'),
(1, '공가',   TRUE,  FALSE, 'N', 1,   TRUE,  'SYSTEM'),
(1, '출장',   TRUE,  FALSE, 'N', 1,   TRUE,  'SYSTEM'),
(1, '반차',   TRUE,  TRUE,  'N', 4,   TRUE,  'SYSTEM'),
(1, '대휴',   TRUE,  FALSE, 'N', 4,   TRUE,  'SYSTEM'),
(1, '교육훈련', TRUE, FALSE, 'N', 0,   TRUE,  'SYSTEM');

-- ======================================
-- 9. 게시판
-- ======================================

INSERT INTO TBL_BOARD (COMPANY_ID, BOARD_NM, BOARD_DESC, BOARD_TYPE_CD, IS_PUBLIC, SAVE_USER) VALUES
(1, '공지사항', '회사 공지사항', 'NOTICE', TRUE, 'SYSTEM'),
(1, '자유게시판', '자유롭게 소통하는 공간', 'FREE', TRUE, 'SYSTEM'),
(1, 'Q&A', '질문과 답변', 'QNA', TRUE, 'SYSTEM');

-- ======================================
-- 10. 시스템 설정
-- ======================================

INSERT INTO TBL_SYSTEM_SETTING (SETTING_KEY, SETTING_VALUE, SYS_SET_DESC) VALUES
('COMPANY_NAME', '한영디에스', '회사명'),
('WORK_START_TIME', '09:00', '업무 시작 시간'),
('WORK_END_TIME', '18:00', '업무 종료 시간'),
('ANNUAL_LEAVE_BASE', '15', '기본 연차 일수'),
('FILE_MAX_SIZE_MB', '50', '파일 최대 크기 (MB)');

-- ======================================
-- 11. HR 설정 (회사별 기본 설정)
-- ======================================

-- HR 설정 (V6 통합: APPLY_NAT_HOLIDAY_YN, APPLY_SUBSTITUTE_YN, APPLY_LABOR_DAY_YN)
INSERT INTO TBL_HR_SETTINGS (
    COMPANY_ID,
    WORK_CODE_TYP_CD,
    TIME_DISP_UNIT_CD,
    PC_AUTO_ATTD_USE_YN,
    NOTIFY_SELF_USE_YN,
    NOTIFY_MGR_USE_YN,
    NOTIFY_DEPT_USE_YN,
    NOTIFY_HR_USE_YN,
    LEAVE_ACCRUAL_TYP_CD,
    ANNUAL_BASE_DT,
    ANNUAL_CARRY_USE_YN,
    REWARD_CARRY_USE_YN,
    MINUS_LEAVE_USE_YN,
    CALENDAR_USE_YN,
    CALENDAR_PRINT_TYP_CD,
    PROMOTION_MNG_USE_YN,
    REMOTE_WORK_USE_YN,
    PAYROLL_USE_YN,
    CONTRACT_USE_YN,
    CERT_USE_YN,
    AWAY_USE_YN,
    LEAVE_EXTRA_YEAR_USE_YN,
    ANNUAL_LEAVE_DAYS,
    DAILY_MAX_HOURS,
    TIME_LEAVE_USE_LIMIT_YN,
    TIME_LEAVE_START_LIMIT_YN,
    APPLY_NAT_HOLIDAY_YN,
    APPLY_SUBSTITUTE_YN,
    APPLY_LABOR_DAY_YN,
    SAVE_USER
) VALUES (
    1,                      -- COMPANY_ID
    'seoul',                -- WORK_CODE_TYP_CD
    'hour',                 -- TIME_DISP_UNIT_CD
    'N',                    -- PC_AUTO_ATTD_USE_YN
    'Y',                    -- NOTIFY_SELF_USE_YN
    'Y',                    -- NOTIFY_MGR_USE_YN
    'Y',                    -- NOTIFY_DEPT_USE_YN
    'Y',                    -- NOTIFY_HR_USE_YN
    'annual',               -- LEAVE_ACCRUAL_TYP_CD
    '03-01',                -- ANNUAL_BASE_DT
    'N',                    -- ANNUAL_CARRY_USE_YN
    'N',                    -- REWARD_CARRY_USE_YN
    'N',                    -- MINUS_LEAVE_USE_YN
    'N',                    -- CALENDAR_USE_YN
    'complete',             -- CALENDAR_PRINT_TYP_CD
    'N',                    -- PROMOTION_MNG_USE_YN
    'N',                    -- REMOTE_WORK_USE_YN
    'N',                    -- PAYROLL_USE_YN
    'N',                    -- CONTRACT_USE_YN
    'N',                    -- CERT_USE_YN
    'N',                    -- AWAY_USE_YN
    'N',                    -- LEAVE_EXTRA_YEAR_USE_YN
    '[0,15,15,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,25,25,25]',  -- ANNUAL_LEAVE_DAYS
    0,                      -- DAILY_MAX_HOURS
    'N',                    -- TIME_LEAVE_USE_LIMIT_YN
    'N',                    -- TIME_LEAVE_START_LIMIT_YN
    'N',                    -- APPLY_NAT_HOLIDAY_YN
    'N',                    -- APPLY_SUBSTITUTE_YN
    'N',                    -- APPLY_LABOR_DAY_YN
    'SYSTEM'                -- SAVE_USER
);

-- ======================================
-- 12. 근무상태
-- ======================================

INSERT INTO TBL_WORK_STATUS (COMPANY_ID, WORK_STAT_CD, INCLUDE_WORK_TIME_CD, IS_ACTIVE, SORT_ORD, SAVE_USER) VALUES
(1, '개인외출', 'exclude', TRUE, 1, 'SYSTEM'),
(1, '외근', 'include', TRUE, 2, 'SYSTEM'),
(1, '공외출', 'include', TRUE, 3, 'SYSTEM'),
(1, '반차', 'include', TRUE, 4, 'SYSTEM'),
(1, '년차', 'include', TRUE, 5, 'SYSTEM'),
(1, '공가', 'include', TRUE, 6, 'SYSTEM'),
(1, '경조사', 'include', TRUE, 7, 'SYSTEM');

-- ======================================
-- 13. 일일근무규칙
-- ======================================

-- 기존 데이터가 없을 경우에만 삽입 (중복 방지)
-- 상근제: 8시출근
INSERT INTO TBL_DAILY_WORK_RULE (
    COMPANY_ID, DAY_WORK_RULE_NM, WORK_RULE_CATEGORY_NM, IS_ACTIVE, IS_HOLIDAY_ONLY, COMMUTE_TYP_CD,
    START_TIME, END_TIME, BREAK_TIME_TYP_CD, STANDARD_WORK_MINUTES,
    OVERTIME_MINUTES, OVERTIME_RULE_TYP_CD, IS_DEFAULT, SORT_ORD, SAVE_USER
)
SELECT 1, '8시출근', '상근제', TRUE, FALSE, 'specified',
       '08:00'::TIME, '17:00'::TIME, 'fixed', 480,
       0, 'no-limit', TRUE, 1, 'SYSTEM'
WHERE NOT EXISTS (
    SELECT 1 FROM TBL_DAILY_WORK_RULE 
    WHERE COMPANY_ID = 1 AND DAY_WORK_RULE_NM = '8시출근'
);

-- 야간: 교대-야간
INSERT INTO TBL_DAILY_WORK_RULE (
    COMPANY_ID, DAY_WORK_RULE_NM, WORK_RULE_CATEGORY_NM, IS_ACTIVE, IS_HOLIDAY_ONLY, COMMUTE_TYP_CD,
    START_TIME, END_TIME, BREAK_TIME_TYP_CD, STANDARD_WORK_MINUTES,
    OVERTIME_MINUTES, OVERTIME_RULE_TYP_CD, IS_DEFAULT, SORT_ORD, SAVE_USER
)
SELECT 1, '교대-야간', '야간', TRUE, FALSE, 'specified',
       '19:00'::TIME, '07:00'::TIME, 'fixed', 660,
       0, 'no-limit', FALSE, 2, 'SYSTEM'
WHERE NOT EXISTS (
    SELECT 1 FROM TBL_DAILY_WORK_RULE 
    WHERE COMPANY_ID = 1 AND DAY_WORK_RULE_NM = '교대-야간'
);

-- 주간: 교대-주간
INSERT INTO TBL_DAILY_WORK_RULE (
    COMPANY_ID, DAY_WORK_RULE_NM, WORK_RULE_CATEGORY_NM, IS_ACTIVE, IS_HOLIDAY_ONLY, COMMUTE_TYP_CD,
    START_TIME, END_TIME, BREAK_TIME_TYP_CD, STANDARD_WORK_MINUTES,
    OVERTIME_MINUTES, OVERTIME_RULE_TYP_CD, IS_DEFAULT, SORT_ORD, SAVE_USER
)
SELECT 1, '교대-주간', '주간', TRUE, FALSE, 'specified',
       '07:00'::TIME, '19:00'::TIME, 'fixed', 660,
       0, 'no-limit', FALSE, 3, 'SYSTEM'
WHERE NOT EXISTS (
    SELECT 1 FROM TBL_DAILY_WORK_RULE 
    WHERE COMPANY_ID = 1 AND DAY_WORK_RULE_NM = '교대-주간'
);

-- 자율: 자율출퇴근
INSERT INTO TBL_DAILY_WORK_RULE (
    COMPANY_ID, DAY_WORK_RULE_NM, WORK_RULE_CATEGORY_NM, IS_ACTIVE, IS_HOLIDAY_ONLY, COMMUTE_TYP_CD,
    START_TIME, END_TIME, MANDATORY_START, MANDATORY_END, BREAK_TIME_TYP_CD, STANDARD_WORK_MINUTES,
    OVERTIME_MINUTES, OVERTIME_RULE_TYP_CD, IS_DEFAULT, SORT_ORD, SAVE_USER
)
SELECT 1, '자율출퇴근', '자율', TRUE, FALSE, 'flexible',
       NULL, NULL, '10:00', '14:00', 'fixed', 480,
       0, 'no-limit', FALSE, 4, 'SYSTEM'
WHERE NOT EXISTS (
    SELECT 1 FROM TBL_DAILY_WORK_RULE 
    WHERE COMPANY_ID = 1 AND DAY_WORK_RULE_NM = '자율출퇴근'
);

-- ======================================
-- 14. 휴게시간
-- ======================================

-- 상근제: 8시출근 - 휴게시간 12:00-13:00
INSERT INTO TBL_BREAK_TIME (DAY_WORK_RULE_ID, START_TIME, END_TIME, SORT_ORD, SAVE_USER)
SELECT DAY_WORK_RULE_ID, '12:00', '13:00', 1, 'SYSTEM'
FROM TBL_DAILY_WORK_RULE
WHERE WORK_RULE_CATEGORY_NM = '상근제' AND DAY_WORK_RULE_NM = '8시출근' AND COMPANY_ID = 1
  AND NOT EXISTS (
      SELECT 1 FROM TBL_BREAK_TIME 
      WHERE DAY_WORK_RULE_ID = TBL_DAILY_WORK_RULE.DAY_WORK_RULE_ID 
        AND START_TIME = '12:00' AND END_TIME = '13:00'
  )
LIMIT 1;

-- 야간: 교대-야간 - 휴게시간 23:00-23:30, 03:00-03:30
INSERT INTO TBL_BREAK_TIME (DAY_WORK_RULE_ID, START_TIME, END_TIME, SORT_ORD, SAVE_USER)
SELECT DAY_WORK_RULE_ID, '23:00', '23:30', 1, 'SYSTEM'
FROM TBL_DAILY_WORK_RULE
WHERE WORK_RULE_CATEGORY_NM = '야간' AND DAY_WORK_RULE_NM = '교대-야간' AND COMPANY_ID = 1
  AND NOT EXISTS (
      SELECT 1 FROM TBL_BREAK_TIME 
      WHERE DAY_WORK_RULE_ID = TBL_DAILY_WORK_RULE.DAY_WORK_RULE_ID 
        AND START_TIME = '23:00' AND END_TIME = '23:30'
  )
LIMIT 1;

INSERT INTO TBL_BREAK_TIME (DAY_WORK_RULE_ID, START_TIME, END_TIME, SORT_ORD, SAVE_USER)
SELECT DAY_WORK_RULE_ID, '03:00', '03:30', 2, 'SYSTEM'
FROM TBL_DAILY_WORK_RULE
WHERE WORK_RULE_CATEGORY_NM = '야간' AND DAY_WORK_RULE_NM = '교대-야간' AND COMPANY_ID = 1
  AND NOT EXISTS (
      SELECT 1 FROM TBL_BREAK_TIME 
      WHERE DAY_WORK_RULE_ID = TBL_DAILY_WORK_RULE.DAY_WORK_RULE_ID 
        AND START_TIME = '03:00' AND END_TIME = '03:30'
  )
LIMIT 1;

-- 주간: 교대-주간 - 휴게시간 11:00-11:30, 17:00-17:30
INSERT INTO TBL_BREAK_TIME (DAY_WORK_RULE_ID, START_TIME, END_TIME, SORT_ORD, SAVE_USER)
SELECT DAY_WORK_RULE_ID, '11:00', '11:30', 1, 'SYSTEM'
FROM TBL_DAILY_WORK_RULE
WHERE WORK_RULE_CATEGORY_NM = '주간' AND DAY_WORK_RULE_NM = '교대-주간' AND COMPANY_ID = 1
  AND NOT EXISTS (
      SELECT 1 FROM TBL_BREAK_TIME 
      WHERE DAY_WORK_RULE_ID = TBL_DAILY_WORK_RULE.DAY_WORK_RULE_ID 
        AND START_TIME = '11:00' AND END_TIME = '11:30'
  )
LIMIT 1;

INSERT INTO TBL_BREAK_TIME (DAY_WORK_RULE_ID, START_TIME, END_TIME, SORT_ORD, SAVE_USER)
SELECT DAY_WORK_RULE_ID, '17:00', '17:30', 2, 'SYSTEM'
FROM TBL_DAILY_WORK_RULE
WHERE WORK_RULE_CATEGORY_NM = '주간' AND DAY_WORK_RULE_NM = '교대-주간' AND COMPANY_ID = 1
  AND NOT EXISTS (
      SELECT 1 FROM TBL_BREAK_TIME 
      WHERE DAY_WORK_RULE_ID = TBL_DAILY_WORK_RULE.DAY_WORK_RULE_ID 
        AND START_TIME = '17:00' AND END_TIME = '17:30'
  )
LIMIT 1;

-- 자율: 자율출퇴근 - 휴게시간 12:00-13:00
INSERT INTO TBL_BREAK_TIME (DAY_WORK_RULE_ID, START_TIME, END_TIME, SORT_ORD, SAVE_USER)
SELECT DAY_WORK_RULE_ID, '12:00', '13:00', 1, 'SYSTEM'
FROM TBL_DAILY_WORK_RULE
WHERE WORK_RULE_CATEGORY_NM = '자율' AND DAY_WORK_RULE_NM = '자율출퇴근' AND COMPANY_ID = 1
  AND NOT EXISTS (
      SELECT 1 FROM TBL_BREAK_TIME 
      WHERE DAY_WORK_RULE_ID = TBL_DAILY_WORK_RULE.DAY_WORK_RULE_ID 
        AND START_TIME = '12:00' AND END_TIME = '13:00'
  )
LIMIT 1;

-- 자율출퇴근의 의무근무시간대 설정은 별도 관리

-- ======================================
-- 15. 회사 휴일
-- ======================================


-- ======================================
-- 16. 근무 장소
-- ======================================

INSERT INTO TBL_WORK_LOCATION (COMPANY_ID, WORK_LOC_NM, IP_ADDRESS, IS_ACTIVE, SAVE_USER) VALUES
(1, '본사', '192.168.0.*', TRUE, 'SYSTEM'),
(1, '지사', '10.0.0.*', TRUE, 'SYSTEM');

-- ======================================
-- 17. 공통 코드 그룹 (MES 구조)
-- ======================================

INSERT INTO TBL_COM_CD_GRP (GRP_CD, GRP_NM, USE_YN, REMARKS, SAVE_USER) VALUES
('USER_STATUS', '사용자 상태', 'Y', '사용자 계정 상태', 'SYSTEM'),
('MAIL_FLD_TYP', '메일 폴더 타입', 'Y', '메일 폴더 종류', 'SYSTEM'),
('MAIL_RCP_TYP', '메일 수신자 타입', 'Y', '수신자 구분', 'SYSTEM'),
('APV_DOC_STAT', '결재 문서 상태', 'Y', '결재 문서 진행 상태', 'SYSTEM'),
('APV_LINE_TYP', '결재선 타입', 'Y', '결재/합의/참조 구분', 'SYSTEM'),
('APV_LINE_STAT', '결재선 상태', 'Y', '결재선 진행 상태', 'SYSTEM'),
('ATD_STAT', '근태 상태', 'Y', '출퇴근 상태', 'SYSTEM'),
('LV_REQ_STAT', '휴가 신청 상태', 'Y', '휴가 신청 진행 상태', 'SYSTEM'),
('LV_STAT', '휴가 상태', 'Y', '휴가 상태', 'SYSTEM'),
('EVT_ATD_STAT', '일정 참석자 상태', 'Y', '참석 여부 상태', 'SYSTEM'),
('BOARD_TYP', '게시판 타입', 'Y', '게시판 종류', 'SYSTEM'),
('DEVICE_TYP', '디바이스 타입', 'Y', '모바일 디바이스 종류', 'SYSTEM'),
('WORK_CODE_TYP', '근무 코드 타입', 'Y', '근무 코드 타입 (서울, 부산 등)', 'SYSTEM'),
('TIME_DISP_UNIT', '시간 표시 단위', 'Y', '시간 표시 단위 (시간, 분)', 'SYSTEM'),
('LV_ACCRUAL_TYP', '휴가 발생 타입', 'Y', '휴가 발생 타입 (연간, 월간 등)', 'SYSTEM'),
('CAL_PRINT_TYP', '캘린더 출력 타입', 'Y', '캘린더 출력 타입', 'SYSTEM'),
('INCLUDE_WORK_TIME', '근무시간 포함 여부', 'Y', '근무시간 포함 여부', 'SYSTEM'),
('HOLIDAY_FREQ', '휴일 반복 주기', 'Y', '휴일 반복 주기 (연간, 월간 등)', 'SYSTEM'),
('HOLIDAY_TYP', '휴일 타입', 'Y', '휴일 타입 (공휴일, 회사휴일 등)', 'SYSTEM'),
('COMMUTE_TYP', '출퇴근 타입', 'Y', '출퇴근 타입 (지정, 유연 등)', 'SYSTEM'),
('BREAK_TIME_TYP', '휴게시간 타입', 'Y', '휴게시간 타입 (고정, 유연 등)', 'SYSTEM'),
('OT_RULE_TYP', '연장근무 규칙 타입', 'Y', '연장근무 규칙 타입', 'SYSTEM'),
('PRODUCTION_TYP', '생산 타입', 'Y', '휴가 생산 타입 (필수, 선택 등)', 'SYSTEM'),
('TIME_BASE', '시간 기준', 'Y', '휴가 시간 기준 (허용, 불허 등)', 'SYSTEM'),
('BAT_JOB_STAT', '배치 작업 상태', 'Y', '배치 작업 실행 상태', 'SYSTEM'),
('BAT_JOB_DTL_STAT', '배치 작업 상세 상태', 'Y', '배치 작업 상세 실행 상태', 'SYSTEM');

-- ======================================
-- 18. 공통 코드 상세 (MES 구조)
-- ======================================

-- 사용자 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('USER_STATUS', 'ACTIVE', '활성', 'Active', 1, 'Y', 'SYSTEM'),
('USER_STATUS', 'INACTIVE', '비활성', 'Inactive', 2, 'Y', 'SYSTEM'),
('USER_STATUS', 'RESIGNED', '퇴사', 'Resigned', 3, 'Y', 'SYSTEM');

-- 메일 폴더 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('MAIL_FLD_TYP', 'INBOX', '받은편지함', 'Inbox', 1, 'Y', 'SYSTEM'),
('MAIL_FLD_TYP', 'SENT', '보낸편지함', 'Sent', 2, 'Y', 'SYSTEM'),
('MAIL_FLD_TYP', 'DRAFTS', '임시보관함', 'Drafts', 3, 'Y', 'SYSTEM'),
('MAIL_FLD_TYP', 'SPAM', '스팸', 'Spam', 4, 'Y', 'SYSTEM'),
('MAIL_FLD_TYP', 'TRASH', '휴지통', 'Trash', 5, 'Y', 'SYSTEM'),
('MAIL_FLD_TYP', 'CUSTOM', '사용자정의', 'Custom', 6, 'Y', 'SYSTEM');

-- 메일 수신자 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('MAIL_RCP_TYP', 'TO', '받는사람', 'To', 1, 'Y', 'SYSTEM'),
('MAIL_RCP_TYP', 'CC', '참조', 'Cc', 2, 'Y', 'SYSTEM'),
('MAIL_RCP_TYP', 'BCC', '숨은참조', 'Bcc', 3, 'Y', 'SYSTEM');

-- 결재 문서 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_DOC_STAT', 'DRAFT', '임시저장', 'Draft', 1, 'Y', 'SYSTEM'),
('APV_DOC_STAT', 'PENDING', '대기', 'Pending', 2, 'Y', 'SYSTEM'),
('APV_DOC_STAT', 'IN_PROGRESS', '진행중', 'In Progress', 3, 'Y', 'SYSTEM'),
('APV_DOC_STAT', 'APPROVED', '승인', 'Approved', 4, 'Y', 'SYSTEM'),
('APV_DOC_STAT', 'REJECTED', '반려', 'Rejected', 5, 'Y', 'SYSTEM'),
('APV_DOC_STAT', 'CANCELED', '취소', 'Canceled', 6, 'Y', 'SYSTEM');

-- 결재선 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_LINE_TYP', 'APPROVAL', '결재', 'Approval', 1, 'Y', 'SYSTEM'),
('APV_LINE_TYP', 'AGREEMENT', '합의', 'Agreement', 2, 'Y', 'SYSTEM'),
('APV_LINE_TYP', 'REFERENCE', '참조', 'Reference', 3, 'Y', 'SYSTEM');

-- 결재선 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('APV_LINE_STAT', 'PENDING', '대기', 'Pending', 1, 'Y', 'SYSTEM'),
('APV_LINE_STAT', 'APPROVED', '승인', 'Approved', 2, 'Y', 'SYSTEM'),
('APV_LINE_STAT', 'REJECTED', '반려', 'Rejected', 3, 'Y', 'SYSTEM'),
('APV_LINE_STAT', 'SKIPPED', '건너뜀', 'Skipped', 4, 'Y', 'SYSTEM');

-- 근태 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('ATD_STAT', 'PRESENT', '출근', 'Present', 1, 'Y', 'SYSTEM'),
('ATD_STAT', 'ABSENT', '결근', 'Absent', 2, 'Y', 'SYSTEM'),
('ATD_STAT', 'LATE', '지각', 'Late', 3, 'Y', 'SYSTEM'),
('ATD_STAT', 'EARLY_LEAVE', '조퇴', 'Early Leave', 4, 'Y', 'SYSTEM'),
('ATD_STAT', 'HALF_DAY', '반차', 'Half Day', 5, 'Y', 'SYSTEM');

-- 휴가 신청 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('LV_REQ_STAT', 'PENDING', '대기', 'Pending', 1, 'Y', 'SYSTEM'),
('LV_REQ_STAT', 'APPROVED', '승인', 'Approved', 2, 'Y', 'SYSTEM'),
('LV_REQ_STAT', 'REJECTED', '반려', 'Rejected', 3, 'Y', 'SYSTEM'),
('LV_REQ_STAT', 'CANCELED', '취소', 'Canceled', 4, 'Y', 'SYSTEM');

-- 휴가 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('LV_STAT', 'ACTIVE', '활성', 'Active', 1, 'Y', 'SYSTEM'),
('LV_STAT', 'EXPIRED', '만료', 'Expired', 2, 'Y', 'SYSTEM'),
('LV_STAT', 'USED', '사용완료', 'Used', 3, 'Y', 'SYSTEM');

-- 일정 참석자 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('EVT_ATD_STAT', 'PENDING', '대기', 'Pending', 1, 'Y', 'SYSTEM'),
('EVT_ATD_STAT', 'ACCEPTED', '수락', 'Accepted', 2, 'Y', 'SYSTEM'),
('EVT_ATD_STAT', 'DECLINED', '거절', 'Declined', 3, 'Y', 'SYSTEM'),
('EVT_ATD_STAT', 'TENTATIVE', '미정', 'Tentative', 4, 'Y', 'SYSTEM');

-- 게시판 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('BOARD_TYP', 'NOTICE', '공지사항', 'Notice', 1, 'Y', 'SYSTEM'),
('BOARD_TYP', 'FREE', '자유게시판', 'Free', 2, 'Y', 'SYSTEM'),
('BOARD_TYP', 'QNA', 'Q&A', 'Q&A', 3, 'Y', 'SYSTEM');

-- 디바이스 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('DEVICE_TYP', 'IOS', 'iOS', 'iOS', 1, 'Y', 'SYSTEM'),
('DEVICE_TYP', 'ANDROID', 'Android', 'Android', 2, 'Y', 'SYSTEM');

-- 근무 코드 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('WORK_CODE_TYP', 'seoul', '서울', 'Seoul', 1, 'Y', 'SYSTEM'),
('WORK_CODE_TYP', 'busan', '부산', 'Busan', 2, 'Y', 'SYSTEM'),
('WORK_CODE_TYP', 'daegu', '대구', 'Daegu', 3, 'Y', 'SYSTEM');

-- 시간 표시 단위
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('TIME_DISP_UNIT', 'hour', '시간', 'Hour', 1, 'Y', 'SYSTEM'),
('TIME_DISP_UNIT', 'minute', '분', 'Minute', 2, 'Y', 'SYSTEM');

-- 휴가 발생 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('LV_ACCRUAL_TYP', 'annual', '연간', 'Annual', 1, 'Y', 'SYSTEM'),
('LV_ACCRUAL_TYP', 'monthly', '월간', 'Monthly', 2, 'Y', 'SYSTEM');

-- 캘린더 출력 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('CAL_PRINT_TYP', 'complete', '완전', 'Complete', 1, 'Y', 'SYSTEM'),
('CAL_PRINT_TYP', 'summary', '요약', 'Summary', 2, 'Y', 'SYSTEM');

-- 근무시간 포함 여부
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('INCLUDE_WORK_TIME', 'include', '포함', 'Include', 1, 'Y', 'SYSTEM'),
('INCLUDE_WORK_TIME', 'exclude', '제외', 'Exclude', 2, 'Y', 'SYSTEM');

-- 휴일 반복 주기
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('HOLIDAY_FREQ', 'yearly', '연간', 'Yearly', 1, 'Y', 'SYSTEM'),
('HOLIDAY_FREQ', 'monthly', '월간', 'Monthly', 2, 'Y', 'SYSTEM'),
('HOLIDAY_FREQ', 'once', '1회', 'Once', 3, 'Y', 'SYSTEM');

-- 휴일 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('HOLIDAY_TYP', 'holiday', '공휴일', 'Holiday', 1, 'Y', 'SYSTEM'),
('HOLIDAY_TYP', 'company', '회사휴일', 'Company Holiday', 2, 'Y', 'SYSTEM');

-- 출퇴근 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('COMMUTE_TYP', 'specified', '지정', 'Specified', 1, 'Y', 'SYSTEM'),
('COMMUTE_TYP', 'flexible', '유연', 'Flexible', 2, 'Y', 'SYSTEM');

-- 휴게시간 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('BREAK_TIME_TYP', 'fixed', '고정', 'Fixed', 1, 'Y', 'SYSTEM'),
('BREAK_TIME_TYP', 'flexible', '유연', 'Flexible', 2, 'Y', 'SYSTEM');

-- 연장근무 규칙 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('OT_RULE_TYP', 'no-limit', '제한없음', 'No Limit', 1, 'Y', 'SYSTEM'),
('OT_RULE_TYP', 'daily-limit', '일일제한', 'Daily Limit', 2, 'Y', 'SYSTEM'),
('OT_RULE_TYP', 'weekly-limit', '주간제한', 'Weekly Limit', 3, 'Y', 'SYSTEM');

-- 생산 타입
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('PRODUCTION_TYP', 'required', '필수', 'Required', 1, 'Y', 'SYSTEM'),
('PRODUCTION_TYP', 'optional', '선택', 'Optional', 2, 'Y', 'SYSTEM');

-- 시간 기준
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('TIME_BASE', 'allowed', '허용', 'Allowed', 1, 'Y', 'SYSTEM'),
('TIME_BASE', 'not-allowed', '불허', 'Not Allowed', 2, 'Y', 'SYSTEM');

-- 배치 작업 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('BAT_JOB_STAT', 'RUNNING', '실행중', 'Running', 1, 'Y', 'SYSTEM'),
('BAT_JOB_STAT', 'COMPLETED', '완료', 'Completed', 2, 'Y', 'SYSTEM'),
('BAT_JOB_STAT', 'FAILED', '실패', 'Failed', 3, 'Y', 'SYSTEM');

-- 배치 작업 상세 상태
INSERT INTO TBL_COM_CD_DTL (GRP_CD, DTL_CD, DTL_NM, DTL_NM_EN, SORT_NO, USE_YN, SAVE_USER) VALUES
('BAT_JOB_DTL_STAT', 'SUCCESS', '성공', 'Success', 1, 'Y', 'SYSTEM'),
('BAT_JOB_DTL_STAT', 'FAIL', '실패', 'Fail', 2, 'Y', 'SYSTEM'),
('BAT_JOB_DTL_STAT', 'SKIP', '건너뜀', 'Skip', 3, 'Y', 'SYSTEM');

-- ======================================
-- 19. 메일서버 연동관련 더미데이터 삽입
-- ======================================

-- 각 사용자별 메일 계정 설정 (비밀번호: password123, BCrypt)
INSERT INTO TBL_MAIL_ACCOUNT (
    USER_ID, EMAIL, DISPLAY_NAME,
    SMTP_HOST, SMTP_PORT, SMTP_SSL_ENABLE, SMTP_AUTH,
    IMAP_HOST, IMAP_PORT, IMAP_SSL_ENABLE, IMAP_PROTOCOL,
    USERNAME, PASSWORD_ENCRYPTED,
    IS_ACTIVE, IS_DEFAULT, SYNC_ENABLED, SYNC_INTERVAL_MINUTES
) VALUES
('hyp6511', 'hyp6511@hyds.co.kr', '황영포',
 'mail.hyds.co.kr', 587, TRUE, TRUE,
 'mail.hyds.co.kr', 993, TRUE, 'imap',
 'hyp6511@hyds.co.kr', 'ENC:5khSwqZ2ME5dpS9G7Z2v5wq05pR+vdW+nJIX91k3RVKbprrlX4zq',
 TRUE, TRUE, TRUE, 5),
('dain21c', 'dain21c@hyds.co.kr', '류성수',
 'mail.hyds.co.kr', 587, TRUE, TRUE,
 'mail.hyds.co.kr', 993, TRUE, 'imap',
 'dain21c@hyds.co.kr', 'ENC:5khSwqZ2ME5dpS9G7Z2v5wq05pR+vdW+nJIX91k3RVKbprrlX4zq',
 TRUE, TRUE, TRUE, 5),
('nkjin', 'nkjin@hyds.co.kr', '남경진',
 'mail.hyds.co.kr', 587, TRUE, TRUE,
 'mail.hyds.co.kr', 993, TRUE, 'imap',
 'nkjin@hyds.co.kr', 'ENC:5khSwqZ2ME5dpS9G7Z2v5wq05pR+vdW+nJIX91k3RVKbprrlX4zq',
 TRUE, TRUE, TRUE, 5),
('hmgcin', 'min-gya@hanmail.net', '홍민기',
 'mail.hyds.co.kr', 587, TRUE, TRUE,
 'mail.hyds.co.kr', 993, TRUE, 'imap',
 'min-gya@hanmail.net', 'ENC:5khSwqZ2ME5dpS9G7Z2v5wq05pR+vdW+nJIX91k3RVKbprrlX4zq',
 TRUE, TRUE, TRUE, 5);


INSERT INTO TBL_MAIL_DOMAIN (NAME) VALUES ('hyds.co.kr');


INSERT INTO TBL_MAIL_USER (DOMAIN_ID, EMAIL, PASSWORD) VALUES
((SELECT ID FROM TBL_MAIL_DOMAIN WHERE NAME='hyds.co.kr'), 'hyp6511@hyds.co.kr',
  '{SHA512-CRYPT}$6$aKn7.jBsTfybMImi$Kz9kxbMhg1i.VHzFwpITxFjsCyAjK3gPAt4FlVZsaOlIkuVda3F1/NpoILaMLX52zKyOkT/9rxy1M3EANkZGM/'
),
((SELECT ID FROM TBL_MAIL_DOMAIN WHERE NAME='hyds.co.kr'), 'dain21c@hyds.co.kr',
  '{SHA512-CRYPT}$6$aKn7.jBsTfybMImi$Kz9kxbMhg1i.VHzFwpITxFjsCyAjK3gPAt4FlVZsaOlIkuVda3F1/NpoILaMLX52zKyOkT/9rxy1M3EANkZGM/'
),
((SELECT ID FROM TBL_MAIL_DOMAIN WHERE NAME='hyds.co.kr'), 'nkjin@hyds.co.kr',
  '{SHA512-CRYPT}$6$aKn7.jBsTfybMImi$Kz9kxbMhg1i.VHzFwpITxFjsCyAjK3gPAt4FlVZsaOlIkuVda3F1/NpoILaMLX52zKyOkT/9rxy1M3EANkZGM/'
),
((SELECT ID FROM TBL_MAIL_DOMAIN WHERE NAME='hyds.co.kr'), 'hmgcin@hyds.co.kr',
  '{SHA512-CRYPT}$6$aKn7.jBsTfybMImi$Kz9kxbMhg1i.VHzFwpITxFjsCyAjK3gPAt4FlVZsaOlIkuVda3F1/NpoILaMLX52zKyOkT/9rxy1M3EANkZGM/'
);


-- ======================================
-- 20. 시퀀스 재설정
-- ======================================

SELECT setval('tbl_company_company_id_seq', (SELECT MAX(COMPANY_ID) FROM TBL_COMPANY));
SELECT setval('tbl_user_id_seq', (SELECT MAX(ID) FROM TBL_USER));
SELECT setval('tbl_department_dept_id_seq', (SELECT MAX(DEPT_ID) FROM TBL_DEPARTMENT));
SELECT setval('tbl_position_pos_id_seq', (SELECT MAX(POS_ID) FROM TBL_POSITION));
SELECT setval('tbl_duty_duty_id_seq', (SELECT MAX(DUTY_ID) FROM TBL_DUTY));
SELECT setval('tbl_work_type_work_typ_id_seq', (SELECT MAX(WORK_TYP_ID) FROM TBL_WORK_TYPE));
SELECT setval('tbl_role_role_id_seq', (SELECT MAX(ROLE_ID) FROM TBL_ROLE));
SELECT setval('tbl_leave_type_lv_typ_id_seq', (SELECT MAX(LV_TYP_ID) FROM TBL_LEAVE_TYPE));
SELECT setval('tbl_board_board_id_seq', (SELECT MAX(BOARD_ID) FROM TBL_BOARD));
SELECT setval('tbl_system_setting_sys_set_id_seq', (SELECT MAX(SYS_SET_ID) FROM TBL_SYSTEM_SETTING));
SELECT setval('tbl_hr_settings_hr_set_id_seq', (SELECT MAX(HR_SET_ID) FROM TBL_HR_SETTINGS));
SELECT setval('tbl_work_status_work_stat_id_seq', (SELECT MAX(WORK_STAT_ID) FROM TBL_WORK_STATUS));
SELECT setval('tbl_company_holiday_com_hol_id_seq', (SELECT MAX(COM_HOL_ID) FROM TBL_COMPANY_HOLIDAY));
SELECT setval('tbl_work_location_work_loc_id_seq', (SELECT MAX(WORK_LOC_ID) FROM TBL_WORK_LOCATION));
SELECT setval('tbl_daily_work_rule_day_work_rule_id_seq', (SELECT MAX(DAY_WORK_RULE_ID) FROM TBL_DAILY_WORK_RULE));
SELECT setval('tbl_break_time_brk_tm_id_seq', (SELECT MAX(BRK_TM_ID) FROM TBL_BREAK_TIME));
SELECT setval('tbl_overtime_rule_ot_rule_id_seq', (SELECT MAX(OT_RULE_ID) FROM TBL_OVERTIME_RULE));
SELECT setval('tbl_mail_account_mail_account_id_seq', (SELECT MAX(MAIL_ACCOUNT_ID) FROM TBL_MAIL_ACCOUNT));
SELECT setval('tbl_mail_domain_id_seq', (SELECT MAX(id) FROM TBL_MAIL_DOMAIN));
SELECT setval('tbl_mail_user_id_seq', (SELECT MAX(id) FROM TBL_MAIL_USER));


-- ======================================
-- 테스트 계정 정보
-- ======================================
-- 
-- 로그인 계정 (27명 시드, 비밀번호 공통: password123):
-- 관리자(4명): hyp6511, dain21c, nkjin, hmgcin
-- 5~27. 일반 사용자
--
-- ======================================
