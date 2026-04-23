# Ams 백엔드 데이터베이스 설계 문서

## 명명 규칙

- **테이블명**: `TBL_` 접두사 + 대문자 (예: `TBL_USERS`)
- **컬럼명**: 대문자 + 언더스코어 (예: `USER_ID`)
- **FK 컬럼**: `{참조테이블}_ID` (예: `DEPARTMENT_ID`)
- **감사 컬럼**: `SAVE_DATE`, `SAVE_USER`, `UPDATE_DATE`, `UPDATE_USER`
- **데이터 타입**: 
  - PostgreSQL 표준 사용: `INTEGER`, `NUMERIC`, `TIMESTAMPTZ`
  - ID: `BIGSERIAL` (자동 증가)
  - 날짜만: `DATE`
  - 날짜+시간: `TIMESTAMPTZ` (TIME ZONE 포함)

## 1. 기술 스택

- **DB**: PostgreSQL 14+
- **ORM**: Spring Data JPA + Hibernate
- **인증**: JWT (Access + Refresh Token)
- **Java**: 17+
- **Framework**: Spring Boot 3.x

## 2. 설계 원칙

1. **정규화**: 3NF 기준, 필요시 반정규화
2. **Soft Delete 미사용**: 삭제는 물리 삭제 (필요시 재고려)
3. **감사(Audit)**: `SAVE_DATE`, `SAVE_USER`, `UPDATE_DATE`, `UPDATE_USER`로 추적
4. **멀티테넌시**: `COMPANY_ID`로 회사/법인 구분 (확장성 고려)
5. **타임존 지원**: `TIMESTAMPTZ` 사용으로 글로벌 지원

## 3. 핵심 엔티티 설계

### 3.1 회사/법인 (Multi-tenancy)

#### `TBL_COMPANIES` (회사/법인)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 회사 ID |
| NAME | VARCHAR(100) | NOT NULL | 회사명 |
| CODE | VARCHAR(50) | UK | 회사 코드 |
| ADDRESS | VARCHAR(255) | | 주소 |
| PHONE | VARCHAR(20) | | 대표 전화 |
| EMAIL | VARCHAR(255) | | 대표 이메일 |
| IS_ACTIVE | BOOLEAN | NOT NULL, DEFAULT TRUE | 활성 여부 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**비즈니스 로직**:
- 모든 마스터 데이터 및 트랜잭션 데이터는 `COMPANY_ID`로 회사 구분
- 다중 회사 운영 시 데이터 격리 보장

---

### 3.2 사용자 인증 및 권한

#### `TBL_USERS` (사용자)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 사용자 ID |
| COMPANY_ID | BIGINT | FK, NOT NULL | 회사 ID |
| USER_ID | VARCHAR(50) | UK | 로그인 ID |
| PASSWORD | VARCHAR(255) | NOT NULL | BCrypt 암호화 |
| NAME | VARCHAR(100) | NOT NULL | 이름 |
| EMAIL | VARCHAR(255) | UK | 이메일 |
| PHONE | VARCHAR(20) | | 전화번호 |
| MOBILE | VARCHAR(20) | | 휴대폰 |
| EMPLOYEE_NUMBER | VARCHAR(50) | UK | 사번 |
| PROFILE_IMAGE_URL | VARCHAR(500) | | 프로필 이미지 |
| DEPARTMENT_ID | BIGINT | FK | 부서 ID |
| POSITION_ID | BIGINT | FK | 직위 ID |
| WORK_TYPE_ID | BIGINT | FK | 근로형태 ID |
| JOIN_DATE | DATE | | 입사일 |
| RESIGN_DATE | DATE | | 퇴사일 |
| BIRTH_DATE | DATE | | 생년월일 |
| STATUS | VARCHAR(20) | NOT NULL, DEFAULT 'ACTIVE' | ACTIVE, INACTIVE, RESIGNED |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**인덱스**:
- `idx_users_company_id` ON (COMPANY_ID)
- `idx_users_user_id` ON (USER_ID)
- `idx_users_email` ON (EMAIL)
- `idx_users_employee_number` ON (EMPLOYEE_NUMBER)
- `idx_users_department_id` ON (DEPARTMENT_ID)
- `idx_users_status` ON (STATUS)

---

#### `TBL_REFRESH_TOKENS` (리프레시 토큰)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 토큰 ID |
| USER_ID | BIGINT | FK, NOT NULL | 사용자 ID |
| TOKEN | VARCHAR(500) | UK, NOT NULL | 리프레시 토큰 |
| EXPIRES_AT | TIMESTAMPTZ | NOT NULL | 만료일시 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |

**비즈니스 로직**:
- Access Token 재발급 시 사용
- 만료된 토큰은 정기적으로 삭제

---

#### `TBL_ROLES` (역할)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 역할 ID |
| COMPANY_ID | BIGINT | FK, NOT NULL | 회사 ID |
| NAME | VARCHAR(50) | UK | 역할명 (ADMIN, USER, HR_MANAGER) |
| DESCRIPTION | TEXT | | 설명 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_USER_ROLES` (사용자-역할 매핑)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| USER_ID | BIGINT | PK, FK | 사용자 ID |
| ROLE_ID | BIGINT | PK, FK | 역할 ID |

**제약조건**:
- PRIMARY KEY (USER_ID, ROLE_ID)
- FOREIGN KEY (USER_ID) REFERENCES TBL_USERS(ID) ON DELETE CASCADE
- FOREIGN KEY (ROLE_ID) REFERENCES TBL_ROLES(ID) ON DELETE CASCADE

---

### 3.3 조직 및 HR

#### `TBL_DEPARTMENTS` (부서/조직) ⭐

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 부서 ID |
| COMPANY_ID | BIGINT | FK, NOT NULL | 회사 ID |
| PARENT_ID | BIGINT | FK | 상위 부서 ID |
| MANAGER_ID | BIGINT | FK | **조직장 (결재권자)** |
| NAME | VARCHAR(100) | NOT NULL | 부서명 |
| CODE | VARCHAR(50) | UK | 부서 코드 |
| ORDER_INDEX | INTEGER | NOT NULL, DEFAULT 0 | 정렬 순서 |
| DEPTH | INTEGER | NOT NULL, DEFAULT 0 | 조직도 깊이 |
| PATH | VARCHAR(500) | | Materialized Path (예: /1/3/7/) |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**인덱스**:
- `idx_departments_parent_id` ON (PARENT_ID)
- `idx_departments_manager_id` ON (MANAGER_ID)
- `idx_departments_path` ON (PATH)

**비즈니스 로직**:
- `MANAGER_ID`: 해당 부서의 조직장 (결재선 자동 구성 시 사용)
- `PATH`: 조직도 계층 조회 최적화 (Materialized Path 패턴)

---

#### `TBL_POSITIONS` (직위)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 직위 ID |
| COMPANY_ID | BIGINT | FK, NOT NULL | 회사 ID |
| NAME | VARCHAR(50) | NOT NULL | 직위명 (사원, 대리, 과장, 차장, 부장, 팀장) |
| LEVEL | INTEGER | NOT NULL | 직급 레벨 (숫자 클수록 높음) |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_WORK_TYPES` (근로형태)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 근로형태 ID |
| COMPANY_ID | BIGINT | FK, NOT NULL | 회사 ID |
| NAME | VARCHAR(50) | NOT NULL | 근로형태명 (정규직, 계약직, 파견직) |
| DESCRIPTION | TEXT | | 설명 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

### 3.4 메일 (Mail)

#### `TBL_MAIL_FOLDERS` (메일 폴더)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 폴더 ID |
| USER_ID | BIGINT | FK, NOT NULL | 사용자 ID |
| NAME | VARCHAR(100) | NOT NULL | 폴더명 |
| TYPE | VARCHAR(20) | NOT NULL | INBOX, SENT, DRAFTS, SPAM, TRASH, CUSTOM |
| PARENT_ID | BIGINT | FK | 상위 폴더 ID |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_MAILS` (메일)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 메일 ID |
| SENDER_ID | BIGINT | FK, NOT NULL | 발신자 ID |
| SUBJECT | VARCHAR(500) | | 제목 |
| BODY | TEXT | | 본문 |
| HAS_ATTACHMENT | BOOLEAN | NOT NULL, DEFAULT FALSE | 첨부파일 여부 |
| SENT_AT | TIMESTAMPTZ | NOT NULL | 발신일시 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**인덱스**:
- `idx_mails_sender_id` ON (SENDER_ID)
- `idx_mails_sent_at` ON (SENT_AT DESC)

---

#### `TBL_MAIL_RECIPIENTS` (메일 수신자)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 수신 ID |
| MAIL_ID | BIGINT | FK, NOT NULL | 메일 ID |
| RECIPIENT_ID | BIGINT | FK, NOT NULL | 수신자 ID |
| TYPE | VARCHAR(10) | NOT NULL | TO, CC, BCC |
| IS_READ | BOOLEAN | NOT NULL, DEFAULT FALSE | 읽음 여부 |
| IS_STARRED | BOOLEAN | NOT NULL, DEFAULT FALSE | 별표 여부 |
| FOLDER_ID | BIGINT | FK, NOT NULL | 폴더 ID (사용자별) |
| READ_AT | TIMESTAMPTZ | | 읽은 일시 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**인덱스**:
- `idx_mail_recipients_recipient_id` ON (RECIPIENT_ID, IS_READ)
- `idx_mail_recipients_folder_id` ON (FOLDER_ID)

---

#### `TBL_MAIL_ATTACHMENTS` (메일 첨부파일)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 첨부파일 ID |
| MAIL_ID | BIGINT | FK, NOT NULL | 메일 ID |
| FILE_NAME | VARCHAR(255) | NOT NULL | 파일명 |
| FILE_PATH | VARCHAR(500) | NOT NULL | 파일 경로 |
| FILE_SIZE | BIGINT | NOT NULL | 파일 크기 (bytes) |
| MIME_TYPE | VARCHAR(100) | NOT NULL | MIME 타입 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |

---

### 3.5 전자결재 (Approval)

#### `TBL_APPROVAL_FORMS` (결재 양식)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 양식 ID |
| NAME | VARCHAR(200) | NOT NULL | 양식명 (휴가신청서, 지출결의서) |
| CATEGORY | VARCHAR(100) | | 카테고리 |
| FORM_JSON | TEXT | | 양식 구조 (JSON) |
| IS_ACTIVE | BOOLEAN | NOT NULL, DEFAULT TRUE | 활성 여부 |
| CREATED_BY | BIGINT | FK | 생성자 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_APPROVAL_DOCUMENTS` (결재 문서)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 문서 ID |
| FORM_ID | BIGINT | FK | 양식 ID |
| DOCUMENT_NUMBER | VARCHAR(100) | UK | 문서 번호 (자동 생성) |
| TITLE | VARCHAR(500) | NOT NULL | 제목 |
| CONTENT | TEXT | | 내용 |
| DRAFTER_ID | BIGINT | FK, NOT NULL | 기안자 ID |
| STATUS | VARCHAR(20) | NOT NULL, DEFAULT 'DRAFT' | DRAFT, PENDING, IN_PROGRESS, APPROVED, REJECTED, CANCELED |
| DRAFTED_AT | TIMESTAMPTZ | | 기안일시 |
| COMPLETED_AT | TIMESTAMPTZ | | 완료일시 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**인덱스**:
- `idx_approval_documents_drafter_id` ON (DRAFTER_ID, STATUS)
- `idx_approval_documents_document_number` ON (DOCUMENT_NUMBER)
- `idx_approval_documents_save_date` ON (SAVE_DATE DESC)

---

#### `TBL_APPROVAL_LINES` (결재선) ⭐

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 결재선 ID |
| DOCUMENT_ID | BIGINT | FK, NOT NULL | 문서 ID |
| APPROVER_ID | BIGINT | FK, NOT NULL | 결재자 ID |
| LINE_TYPE | VARCHAR(20) | NOT NULL | APPROVAL, AGREEMENT, REFERENCE |
| ORDER_INDEX | INTEGER | NOT NULL | 결재 순서 (1부터 시작) |
| STATUS | VARCHAR(20) | NOT NULL, DEFAULT 'PENDING' | PENDING, APPROVED, REJECTED, SKIPPED |
| COMMENT | TEXT | | 결재 의견 |
| ACTED_AT | TIMESTAMPTZ | | 결재일시 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**인덱스**:
- `idx_approval_lines_approver_id` ON (APPROVER_ID, STATUS)
- `idx_approval_lines_document_id` ON (DOCUMENT_ID, ORDER_INDEX)

**비즈니스 로직**:
1. 기안자의 `DEPARTMENT_ID` 조회
2. `TBL_DEPARTMENTS.MANAGER_ID` (조직장) 조회
3. 조직장을 `ORDER_INDEX=1`로 자동 추가
4. 추가 결재자는 `ORDER_INDEX=2, 3...`으로 구성

---

#### `TBL_APPROVAL_ATTACHMENTS` (결재 첨부파일)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 첨부파일 ID |
| DOCUMENT_ID | BIGINT | FK, NOT NULL | 문서 ID |
| FILE_NAME | VARCHAR(255) | NOT NULL | 파일명 |
| FILE_PATH | VARCHAR(500) | NOT NULL | 파일 경로 |
| FILE_SIZE | BIGINT | NOT NULL | 파일 크기 |
| MIME_TYPE | VARCHAR(100) | NOT NULL | MIME 타입 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |

---

### 3.6 근태/휴가 (Attendance & Leave)

#### `TBL_ATTENDANCE_RECORDS` (출퇴근 기록)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 근태 ID |
| USER_ID | BIGINT | FK, NOT NULL | 사용자 ID |
| WORK_DATE | DATE | NOT NULL | 근무일자 |
| CHECK_IN_TIME | TIMESTAMPTZ | | 출근시간 |
| CHECK_OUT_TIME | TIMESTAMPTZ | | 퇴근시간 |
| WORK_HOURS | NUMERIC(5,2) | | 근무시간 |
| OVERTIME_HOURS | NUMERIC(5,2) | | 초과근무시간 |
| STATUS | VARCHAR(20) | NOT NULL, DEFAULT 'PRESENT' | PRESENT, ABSENT, LATE, EARLY_LEAVE, HALF_DAY |
| NOTE | TEXT | | 비고 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**제약조건**:
- UNIQUE (USER_ID, WORK_DATE)

**인덱스**:
- `idx_attendance_records_user_id_date` ON (USER_ID, WORK_DATE)

---

#### `TBL_LEAVE_TYPES` (휴가 유형)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 휴가 유형 ID |
| NAME | VARCHAR(50) | NOT NULL | 휴가명 (연차, 반차, 병가, 경조사) |
| DEDUCT_DAYS | NUMERIC(3,1) | NOT NULL | 차감 일수 (0.5, 1.0) |
| IS_PAID | BOOLEAN | NOT NULL, DEFAULT TRUE | 유급 여부 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_LEAVE_BALANCES` (연차 잔여)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 잔여 ID |
| USER_ID | BIGINT | FK, NOT NULL | 사용자 ID |
| YEAR | INTEGER | NOT NULL | 연도 |
| TOTAL_DAYS | NUMERIC(4,1) | NOT NULL | 총 연차 |
| USED_DAYS | NUMERIC(4,1) | NOT NULL, DEFAULT 0 | 사용 연차 |
| REMAINING_DAYS | NUMERIC(4,1) | NOT NULL | 잔여 연차 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**제약조건**:
- UNIQUE (USER_ID, YEAR)

---

#### `TBL_LEAVE_REQUESTS` (휴가 신청)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 휴가 신청 ID |
| USER_ID | BIGINT | FK, NOT NULL | 사용자 ID |
| LEAVE_TYPE_ID | BIGINT | FK, NOT NULL | 휴가 유형 ID |
| START_DATE | DATE | NOT NULL | 시작일 |
| END_DATE | DATE | NOT NULL | 종료일 |
| DAYS | NUMERIC(3,1) | NOT NULL | 일수 |
| REASON | TEXT | | 사유 |
| APPROVAL_DOCUMENT_ID | BIGINT | FK | 결재 문서 ID (연동) |
| STATUS | VARCHAR(20) | NOT NULL, DEFAULT 'PENDING' | PENDING, APPROVED, REJECTED, CANCELED |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**인덱스**:
- `idx_leave_requests_user_id` ON (USER_ID, START_DATE, END_DATE)
- `idx_leave_requests_status` ON (STATUS)

---

### 3.7 일정 (Schedule)

#### `TBL_CALENDARS` (캘린더)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 캘린더 ID |
| USER_ID | BIGINT | FK | 사용자 ID (NULL = 공용 캘린더) |
| NAME | VARCHAR(100) | NOT NULL | 캘린더명 |
| COLOR | VARCHAR(20) | | HEX 색상 코드 |
| IS_PUBLIC | BOOLEAN | NOT NULL, DEFAULT FALSE | 공개 여부 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_EVENTS` (일정)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 일정 ID |
| CALENDAR_ID | BIGINT | FK, NOT NULL | 캘린더 ID |
| CREATOR_ID | BIGINT | FK, NOT NULL | 생성자 ID |
| TITLE | VARCHAR(500) | NOT NULL | 제목 |
| DESCRIPTION | TEXT | | 설명 |
| LOCATION | VARCHAR(255) | | 장소 |
| START_DATETIME | TIMESTAMPTZ | NOT NULL | 시작일시 |
| END_DATETIME | TIMESTAMPTZ | NOT NULL | 종료일시 |
| IS_ALL_DAY | BOOLEAN | NOT NULL, DEFAULT FALSE | 종일 여부 |
| RECURRENCE_RULE | VARCHAR(500) | | 반복 규칙 (iCal RRULE) |
| COLOR | VARCHAR(20) | | 색상 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**인덱스**:
- `idx_events_calendar_id` ON (CALENDAR_ID, START_DATETIME)
- `idx_events_creator_id` ON (CREATOR_ID)

---

#### `TBL_EVENT_ATTENDEES` (일정 참석자)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 참석자 ID |
| EVENT_ID | BIGINT | FK, NOT NULL | 일정 ID |
| USER_ID | BIGINT | FK, NOT NULL | 사용자 ID |
| STATUS | VARCHAR(20) | NOT NULL, DEFAULT 'PENDING' | PENDING, ACCEPTED, DECLINED, TENTATIVE |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

### 3.8 주소록 (Contacts)

#### `TBL_CONTACTS` (주소록)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 주소록 ID |
| USER_ID | BIGINT | FK, NOT NULL | 소유자 ID |
| NAME | VARCHAR(100) | NOT NULL | 이름 |
| EMAIL | VARCHAR(255) | | 이메일 |
| PHONE | VARCHAR(20) | | 전화번호 |
| MOBILE | VARCHAR(20) | | 휴대폰 |
| COMPANY | VARCHAR(200) | | 회사명 |
| DEPARTMENT | VARCHAR(100) | | 부서 |
| POSITION | VARCHAR(100) | | 직위 |
| ADDRESS | TEXT | | 주소 |
| NOTE | TEXT | | 메모 |
| IS_FAVORITE | BOOLEAN | NOT NULL, DEFAULT FALSE | 즐겨찾기 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_CONTACT_TAGS` (주소록 태그)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 태그 ID |
| USER_ID | BIGINT | FK, NOT NULL | 소유자 ID |
| NAME | VARCHAR(50) | NOT NULL | 태그명 |
| COLOR | VARCHAR(20) | | 색상 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_CONTACT_TAG_MAPPINGS` (주소록-태그 매핑)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| CONTACT_ID | BIGINT | PK, FK | 주소록 ID |
| TAG_ID | BIGINT | PK, FK | 태그 ID |

**제약조건**:
- PRIMARY KEY (CONTACT_ID, TAG_ID)
- FOREIGN KEY (CONTACT_ID) REFERENCES TBL_CONTACTS(ID) ON DELETE CASCADE
- FOREIGN KEY (TAG_ID) REFERENCES TBL_CONTACT_TAGS(ID) ON DELETE CASCADE

---

### 3.9 게시판 (Board)

#### `TBL_BOARDS` (게시판)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 게시판 ID |
| COMPANY_ID | BIGINT | FK, NOT NULL | 회사 ID |
| NAME | VARCHAR(100) | NOT NULL | 게시판명 |
| DESCRIPTION | TEXT | | 설명 |
| BOARD_TYPE | VARCHAR(20) | NOT NULL | NOTICE, FREE, QNA |
| IS_PUBLIC | BOOLEAN | NOT NULL, DEFAULT TRUE | 공개 여부 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_POSTS` (게시글)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 게시글 ID |
| BOARD_ID | BIGINT | FK, NOT NULL | 게시판 ID |
| AUTHOR_ID | BIGINT | FK, NOT NULL | 작성자 ID |
| TITLE | VARCHAR(500) | NOT NULL | 제목 |
| CONTENT | TEXT | | 내용 |
| VIEW_COUNT | INTEGER | NOT NULL, DEFAULT 0 | 조회수 |
| IS_PINNED | BOOLEAN | NOT NULL, DEFAULT FALSE | 고정 여부 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

#### `TBL_POST_ATTACHMENTS` (게시글 첨부파일)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 첨부파일 ID |
| POST_ID | BIGINT | FK, NOT NULL | 게시글 ID |
| FILE_NAME | VARCHAR(255) | NOT NULL | 파일명 |
| FILE_PATH | VARCHAR(500) | NOT NULL | 파일 경로 |
| FILE_SIZE | BIGINT | NOT NULL | 파일 크기 |
| MIME_TYPE | VARCHAR(100) | NOT NULL | MIME 타입 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |

---

### 3.10 알림 (Notification)

#### `TBL_NOTIFICATIONS` (알림)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 알림 ID |
| USER_ID | BIGINT | FK, NOT NULL | 사용자 ID |
| TYPE | VARCHAR(50) | NOT NULL | APPROVAL, MAIL, SCHEDULE, etc. |
| TITLE | VARCHAR(500) | NOT NULL | 제목 |
| MESSAGE | TEXT | | 메시지 |
| LINK_URL | VARCHAR(500) | | 링크 URL |
| IS_READ | BOOLEAN | NOT NULL, DEFAULT FALSE | 읽음 여부 |
| READ_AT | TIMESTAMPTZ | | 읽은 일시 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |

**인덱스**:
- `idx_notifications_user_id` ON (USER_ID, IS_READ, SAVE_DATE DESC)

---

### 3.11 시스템 설정 (System Settings)

#### `TBL_SYSTEM_SETTINGS` (시스템 설정)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| ID | BIGSERIAL | PK | 설정 ID |
| SETTING_KEY | VARCHAR(100) | UK | 설정 키 |
| SETTING_VALUE | TEXT | | 설정 값 |
| DESCRIPTION | TEXT | | 설명 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

---

## 4. 주요 관계 (Relationships)

```
TBL_COMPANIES 1:N TBL_USERS
TBL_COMPANIES 1:N TBL_DEPARTMENTS
TBL_COMPANIES 1:N TBL_POSITIONS
TBL_COMPANIES 1:N TBL_WORK_TYPES
TBL_COMPANIES 1:N TBL_ROLES
TBL_COMPANIES 1:N TBL_BOARDS

TBL_USERS N:1 TBL_DEPARTMENTS (부서 소속)
TBL_USERS N:1 TBL_POSITIONS (직위)
TBL_USERS N:1 TBL_WORK_TYPES (근로형태)
TBL_USERS N:M TBL_ROLES (권한)

TBL_DEPARTMENTS → self-referencing (조직도 트리)
TBL_DEPARTMENTS N:1 TBL_USERS (조직장)

TBL_MAILS 1:N TBL_MAIL_RECIPIENTS
TBL_MAILS 1:N TBL_MAIL_ATTACHMENTS

TBL_APPROVAL_DOCUMENTS 1:N TBL_APPROVAL_LINES
TBL_APPROVAL_DOCUMENTS 1:N TBL_APPROVAL_ATTACHMENTS
TBL_APPROVAL_DOCUMENTS N:1 TBL_APPROVAL_FORMS

TBL_LEAVE_REQUESTS N:1 TBL_APPROVAL_DOCUMENTS (결재 연동)

TBL_EVENTS 1:N TBL_EVENT_ATTENDEES
TBL_EVENTS N:1 TBL_CALENDARS

TBL_CONTACTS N:M TBL_CONTACT_TAGS
```

---

## 5. 성능 최적화 전략

### 5.1 인덱스

- **복합 인덱스**: 자주 함께 조회되는 컬럼 (예: USER_ID + STATUS)
- **부분 인덱스**: WHERE 조건이 자주 사용되는 경우
- **커버링 인덱스**: SELECT 절의 모든 컬럼을 인덱스에 포함

### 5.2 파티셔닝

- **메일**: `SENT_AT` 기준 월별 파티셔닝
- **결재 문서**: `SAVE_DATE` 기준 분기별 파티셔닝
- **근태 기록**: `WORK_DATE` 기준 연도별 파티셔닝

### 5.3 캐싱

- **Redis**: 읽지 않은 알림 개수, 사용자 세션, 조직도 구조
- **Application**: 시스템 설정, 공통 코드 테이블

---

## 5.4 공통 코드 테이블 설계 ⭐ NEW!

### 개요

여러 테이블에서 반복되는 `VARCHAR` 타입의 상태/타입 컬럼을 공통 코드 테이블로 통합 관리합니다.

### 목적
- 오타 방지 및 데이터 일관성 보장
- 새로운 값 추가 시 DDL 변경 불필요
- 다국어 지원 가능
- 정렬 순서 제어
- 코드값 변경 시 참조 무결성 유지

### 테이블 구조

#### `TBL_CODE_GROUPS` (코드 그룹)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| CODE_GROUP_ID | VARCHAR(50) | PK | 코드 그룹 ID (예: USER_STATUS) |
| CODE_GROUP_NAME | VARCHAR(100) | NOT NULL | 코드 그룹명 (예: 사용자 상태) |
| DESCRIPTION | TEXT | | 설명 |
| IS_ACTIVE | BOOLEAN | NOT NULL, DEFAULT TRUE | 활성 여부 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

#### `TBL_CODES` (코드)

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| CODE_ID | VARCHAR(50) | PK | 코드 ID (예: USER_STATUS_ACTIVE) |
| CODE_GROUP_ID | VARCHAR(50) | FK, NOT NULL | 코드 그룹 ID |
| CODE_NAME | VARCHAR(100) | NOT NULL | 코드명 (예: 재직) |
| CODE_VALUE | VARCHAR(100) | NOT NULL | 코드값 (예: ACTIVE) |
| DESCRIPTION | TEXT | | 설명 |
| SORT_ORDER | INTEGER | NOT NULL, DEFAULT 0 | 정렬 순서 |
| IS_ACTIVE | BOOLEAN | NOT NULL, DEFAULT TRUE | 활성 여부 |
| SAVE_DATE | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 생성일시 |
| SAVE_USER | BIGINT | | 생성자 |
| UPDATE_DATE | TIMESTAMPTZ | | 수정일시 |
| UPDATE_USER | BIGINT | | 수정자 |

**제약 조건**:
- UNIQUE (CODE_GROUP_ID, CODE_VALUE)

### 적용 대상 코드 그룹 (12개)

| 코드 그룹 ID | 그룹명 | 기존 컬럼 | 테이블 |
|-------------|-------|----------|-------|
| USER_STATUS | 사용자 상태 | STATUS | TBL_USERS |
| MAIL_FOLDER_TYPE | 메일 폴더 타입 | FOLDER_TYPE | TBL_MAIL_FOLDERS |
| MAIL_RECIPIENT_TYPE | 메일 수신자 타입 | TYPE | TBL_MAIL_RECIPIENTS |
| APPROVAL_DOCUMENT_STATUS | 결재 문서 상태 | STATUS | TBL_APPROVAL_DOCUMENTS |
| APPROVAL_LINE_TYPE | 결재선 타입 | APPROVAL_TYPE | TBL_APPROVAL_LINES |
| APPROVAL_LINE_STATUS | 결재선 상태 | STATUS | TBL_APPROVAL_LINES |
| ATTENDANCE_STATUS | 근태 상태 | STATUS | TBL_ATTENDANCE_RECORDS |
| LEAVE_REQUEST_STATUS | 휴가 신청 상태 | STATUS | TBL_LEAVE_REQUESTS |
| EVENT_ATTENDEE_STATUS | 일정 참석자 상태 | STATUS | TBL_EVENT_ATTENDEES |
| BOARD_TYPE | 게시판 타입 | BOARD_TYPE | TBL_BOARDS |
| NOTIFICATION_TYPE | 알림 타입 | TYPE | TBL_NOTIFICATIONS |
| DEVICE_TYPE | 디바이스 타입 | DEVICE_TYPE | TBL_USER_DEVICES |

### 기존 테이블 마이그레이션 전략

#### 1단계: 코드 테이블 생성 (V4)
- `TBL_CODE_GROUPS`, `TBL_CODES` 생성
- 기존 사용 중인 모든 코드 값 INSERT

#### 2단계: 새로운 기능 개발 시 (권장)
- 새로운 기능은 코드 테이블 참조
- 기존 VARCHAR 컬럼은 유지하되, 신규 코드는 코드 테이블에서 가져옴

#### 3단계: 단계적 마이그레이션 (선택)
- 테이블별로 FK 추가: `STATUS_CODE_ID`, `TYPE_CODE_ID` 등
- 기존 VARCHAR 컬럼은 Deprecated로 표시
- 일정 기간 후 DROP

### 사용 예시

#### 사용자 상태 코드 조회 (Backend)
```java
// Service Layer
List<Code> userStatusCodes = codeService.getCodesByGroup("USER_STATUS");

// Entity 검증
if (!codeService.isValidCode("USER_STATUS", user.getStatus())) {
    throw new BusinessException(ErrorCode.INVALID_STATUS);
}
```

#### Frontend에서 SELECT BOX 렌더링
```typescript
// API 호출
const { data: statusCodes } = useQuery(
  ['codes', 'USER_STATUS'],
  () => api.getCodes('USER_STATUS')
);

// Select 렌더링
<Select>
  {statusCodes?.map(code => (
    <option key={code.codeId} value={code.codeValue}>
      {code.codeName}
    </option>
  ))}
</Select>
```

### 장점

1. **데이터 일관성**: DB 레벨에서 유효한 값만 사용
2. **유지보수성**: 코드 추가/변경 시 DDL 변경 불필요
3. **확장성**: 다국어, 정렬 순서, 활성화 여부 관리 가능
4. **성능**: 애플리케이션 캐시로 DB 부하 최소화
5. **타입 안전성**: Enum 대신 DB 기반으로 타입 안전성 보장

### 단점 및 고려사항

1. **조인 증가**: SELECT 시 조인이 필요할 수 있음 → 캐싱으로 완화
2. **복잡도**: 단순 Enum보다는 복잡 → 표준화된 구조로 완화
3. **초기 데이터 필수**: 애플리케이션 시작 전 코드 데이터 필수

---

## 6. 보안 고려사항

### 6.1 인증/인가

- **비밀번호**: BCrypt (strength 12)
- **JWT**: HS512 또는 RS256
- **토큰 만료**: Access Token 15분, Refresh Token 7일

### 6.2 데이터 암호화

- **개인정보**: 주민번호, 계좌번호 등 필요시 암호화
- **전송**: HTTPS/TLS 1.3+
- **저장**: PostgreSQL Column-level Encryption (필요시)

### 6.3 접근 제어

- **Row-level Security**: PostgreSQL RLS로 회사별 데이터 격리
- **Audit Trail**: 모든 변경 이력 추적 (SAVE_USER, UPDATE_USER)

---

## 7. 확장성 고려사항

### 7.1 멀티테넌시

- `COMPANY_ID`로 회사별 데이터 완전 격리
- 필요시 스키마 분리 또는 DB 분리 전략 적용

### 7.2 파일 스토리지

- **초기**: 로컬 파일 시스템
- **확장**: AWS S3, Azure Blob Storage
- **FILE_PATH**: 추상화된 URI 형태로 저장

### 7.3 검색 엔진

- **Elasticsearch**: 메일 본문, 게시판 전문 검색
- **Full-text Search**: PostgreSQL ts_vector (초기 단계)

---

## 8. 다음 단계

1. ✅ ERD Mermaid 다이어그램 생성
2. ✅ PostgreSQL DDL 스크립트 작성
3. ✅ Spring Boot JPA Entity 클래스 작성
4. ✅ Flyway Migration 스크립트 작성
5. ✅ 초기 Seed 데이터 스크립트 작성
6. ✅ 공통 코드 테이블 추가 (V4__add_code_tables.sql)

## 9. 참고 문서

- [ERD 다이어그램](erd.md) - Mermaid 기반 ERD 시각화
- [코드 관리 가이드](code-management.md) - 공통 코드 테이블 사용법
- [아키텍처](architecture.md) - 백엔드 아키텍처 설명
- [시작 가이드](../GETTING_STARTED.md) - 프로젝트 설정 및 실행 방법

