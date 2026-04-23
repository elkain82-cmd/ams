# 공통 코드 관리 가이드

## 개요

VARCHAR로 관리하던 상태/타입 값들을 **공통 코드 테이블**로 관리하여 데이터 일관성과 유지보수성을 향상시켰습니다.

---

## 문제점 (이전 방식)

### VARCHAR 직접 저장의 문제
```sql
-- 오타 발생 가능
UPDATE TBL_USERS SET STATUS = 'ACTIV' WHERE ID = 1;  -- 오타!
UPDATE TBL_USERS SET STATUS = 'Active' WHERE ID = 2;  -- 대소문자 불일치!

-- 값 추가 시 DDL 변경 필요
ALTER TABLE TBL_USERS DROP CONSTRAINT chk_user_status;
ALTER TABLE TBL_USERS ADD CONSTRAINT chk_user_status 
    CHECK (STATUS IN ('ACTIVE', 'INACTIVE', 'RESIGNED', 'SUSPENDED'));  -- 새로운 값 추가
```

### 문제점
1. **오타 위험**: 'ACTIVE' vs 'ACTIV' vs 'Active'
2. **일관성 문제**: 동일한 의미를 다른 값으로 저장
3. **확장성**: 새로운 값 추가 시 CHECK 제약조건 변경 필요
4. **다국어 지원 불가**: 화면 표시명을 DB에서 관리 불가
5. **정렬 순서 제어 불가**: 화면에서 원하는 순서로 표시 어려움

---

## 해결 방안: 공통 코드 테이블

### 테이블 구조

```sql
-- 코드 그룹
TBL_CODE_GROUPS
├── CODE_GROUP_ID (PK)        예: 'USER_STATUS'
├── CODE_GROUP_NAME            예: '사용자 상태'
└── DESCRIPTION                예: '사용자 계정 상태'

-- 코드
TBL_CODES
├── CODE_ID (PK)               예: 'USER_STATUS_ACTIVE'
├── CODE_GROUP_ID (FK)         예: 'USER_STATUS'
├── CODE_NAME                  예: '활성' (화면 표시)
├── CODE_VALUE                 예: 'ACTIVE' (DB 저장값)
├── SORT_ORDER                 예: 1 (정렬 순서)
└── IS_ACTIVE                  예: TRUE (사용 여부)
```

---

## 적용된 코드 그룹

| 코드 그룹 ID | 코드 그룹명 | 적용 테이블 |
|-------------|-----------|-----------|
| `USER_STATUS` | 사용자 상태 | TBL_USERS.STATUS |
| `MAIL_FOLDER_TYPE` | 메일 폴더 타입 | TBL_MAIL_FOLDERS.TYPE |
| `MAIL_RECIPIENT_TYPE` | 메일 수신자 타입 | TBL_MAIL_RECIPIENTS.TYPE |
| `APPROVAL_DOCUMENT_STATUS` | 결재 문서 상태 | TBL_APPROVAL_DOCUMENTS.STATUS |
| `APPROVAL_LINE_TYPE` | 결재선 타입 | TBL_APPROVAL_LINES.LINE_TYPE |
| `APPROVAL_LINE_STATUS` | 결재선 상태 | TBL_APPROVAL_LINES.STATUS |
| `ATTENDANCE_STATUS` | 근태 상태 | TBL_ATTENDANCE_RECORDS.STATUS |
| `LEAVE_REQUEST_STATUS` | 휴가 신청 상태 | TBL_LEAVE_REQUESTS.STATUS |
| `EVENT_ATTENDEE_STATUS` | 일정 참석자 상태 | TBL_EVENT_ATTENDEES.STATUS |
| `BOARD_TYPE` | 게시판 타입 | TBL_BOARDS.BOARD_TYPE |
| `NOTIFICATION_TYPE` | 알림 타입 | TBL_NOTIFICATIONS.TYPE |
| `DEVICE_TYPE` | 디바이스 타입 | TBL_USER_DEVICES.DEVICE_TYPE |

---

## 사용 예시

### 1. API로 코드 조회

#### 단일 코드 그룹 조회
```bash
GET /api/codes/USER_STATUS

# 응답
{
  "success": true,
  "data": [
    {
      "codeId": "USER_STATUS_ACTIVE",
      "codeGroupId": "USER_STATUS",
      "codeName": "활성",
      "codeValue": "ACTIVE",
      "sortOrder": 1
    },
    {
      "codeId": "USER_STATUS_INACTIVE",
      "codeGroupId": "USER_STATUS",
      "codeName": "비활성",
      "codeValue": "INACTIVE",
      "sortOrder": 2
    }
  ]
}
```

#### 여러 코드 그룹 조회
```bash
GET /api/codes?codeGroupIds=USER_STATUS,APPROVAL_DOCUMENT_STATUS

# 응답
{
  "success": true,
  "data": {
    "USER_STATUS": [...],
    "APPROVAL_DOCUMENT_STATUS": [...]
  }
}
```

### 2. 프론트엔드에서 사용

```javascript
// React 예시
const [userStatuses, setUserStatuses] = useState([]);

// 코드 조회
useEffect(() => {
  fetch('/api/codes/USER_STATUS', {
    headers: { 'Authorization': `Bearer ${token}` }
  })
    .then(res => res.json())
    .then(result => setUserStatuses(result.data));
}, []);

// Select Box 렌더링
<select>
  {userStatuses.map(code => (
    <option key={code.codeValue} value={code.codeValue}>
      {code.codeName}
    </option>
  ))}
</select>

// 결과:
// <option value="ACTIVE">활성</option>
// <option value="INACTIVE">비활성</option>
// <option value="RESIGNED">퇴사</option>
```

### 3. Backend에서 검증

```java
@Service
@RequiredArgsConstructor
public class UserService {
    
    private final CodeService codeService;
    
    public void updateUserStatus(Long userId, String status) {
        // 코드 검증
        if (!codeService.isValidCode("USER_STATUS", status)) {
            throw new BusinessException(ErrorCode.INVALID_INPUT_VALUE, 
                "Invalid user status: " + status);
        }
        
        // 업데이트 진행
        user.changeStatus(status);
    }
}
```

### 4. 코드명 조회

```java
// 'ACTIVE' → '활성'으로 변환
String codeName = codeService.getCodeName("USER_STATUS", "ACTIVE");
// 결과: "활성"
```

---

## 새로운 코드 추가 방법

### 방법 1: SQL로 직접 추가 (운영 시)

```sql
-- 새로운 사용자 상태 추가: SUSPENDED (정지)
INSERT INTO TBL_CODES (
    CODE_ID, 
    CODE_GROUP_ID, 
    CODE_NAME, 
    CODE_VALUE, 
    SORT_ORDER
) VALUES (
    'USER_STATUS_SUSPENDED',
    'USER_STATUS',
    '정지',
    'SUSPENDED',
    4
);
```

### 방법 2: Admin API로 추가 (향후 구현)

```java
@PostMapping("/api/admin/codes")
public ApiResponse<Code> createCode(@RequestBody CreateCodeRequest request) {
    Code code = codeService.createCode(request);
    return ApiResponse.success(code);
}
```

---

## 장점

### ✅ 1. 데이터 무결성
```sql
-- 기존 (오타 가능)
UPDATE TBL_USERS SET STATUS = 'ACTIV';  -- 오타 발생!

-- 개선 (코드 검증)
UPDATE TBL_USERS SET STATUS = 'SUSPENDED';
-- → 애플리케이션에서 TBL_CODES 테이블 검증 후 저장
```

### ✅ 2. 유지보수 편의성
```sql
-- 코드명 변경 (여러 곳 수정 불필요)
UPDATE TBL_CODES 
SET CODE_NAME = '일시정지' 
WHERE CODE_ID = 'USER_STATUS_SUSPENDED';
-- → 전체 시스템에 즉시 반영
```

### ✅ 3. 다국어 지원
```sql
-- 향후 확장: 다국어 테이블 추가
CREATE TABLE TBL_CODE_I18N (
    CODE_ID VARCHAR(50),
    LANGUAGE_CODE VARCHAR(10),  -- 'ko', 'en', 'ja'
    CODE_NAME VARCHAR(100)
);

INSERT INTO TBL_CODE_I18N VALUES
('USER_STATUS_ACTIVE', 'ko', '활성'),
('USER_STATUS_ACTIVE', 'en', 'Active'),
('USER_STATUS_ACTIVE', 'ja', 'アクティブ');
```

### ✅ 4. 정렬 순서 제어
```sql
-- SORT_ORDER로 화면 표시 순서 제어
SELECT * FROM TBL_CODES 
WHERE CODE_GROUP_ID = 'APPROVAL_DOCUMENT_STATUS'
ORDER BY SORT_ORDER;

-- 결과 (원하는 순서대로):
-- 1. 임시저장 (DRAFT)
-- 2. 대기 (PENDING)
-- 3. 진행중 (IN_PROGRESS)
-- 4. 승인 (APPROVED)
-- 5. 반려 (REJECTED)
```

### ✅ 5. 비활성화 지원
```sql
-- 코드 사용 중지 (데이터 삭제 없이)
UPDATE TBL_CODES 
SET IS_ACTIVE = FALSE 
WHERE CODE_ID = 'USER_STATUS_SUSPENDED';

-- → 신규 등록 시 선택 불가, 기존 데이터는 유지
```

---

## 주의사항

### 1. 기존 데이터 마이그레이션
기존 VARCHAR 값들이 코드 테이블의 `CODE_VALUE`와 일치하는지 확인 필요

```sql
-- 검증 쿼리
SELECT DISTINCT STATUS 
FROM TBL_USERS 
WHERE STATUS NOT IN (
    SELECT CODE_VALUE 
    FROM TBL_CODES 
    WHERE CODE_GROUP_ID = 'USER_STATUS'
);
-- → 결과가 없으면 OK, 있으면 데이터 수정 필요
```

### 2. CHECK 제약조건은 유지
코드 테이블로 관리하더라도, DB 레벨에서 제약조건은 유지하는 것이 안전

```sql
-- 예: TBL_USERS.STATUS
CONSTRAINT chk_user_status CHECK (
    STATUS IN ('ACTIVE', 'INACTIVE', 'RESIGNED', 'SUSPENDED')
)
```

### 3. 캐싱 활용
코드는 자주 변경되지 않으므로 Redis 등으로 캐싱 권장

```java
@Cacheable(value = "codes", key = "#codeGroupId")
public List<Code> getCodesByGroup(String codeGroupId) {
    return codeRepository.findByCodeGroupIdAndIsActiveTrueOrderBySortOrder(codeGroupId);
}
```

---

## API 목록

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/codes/{codeGroupId}` | 코드 그룹별 조회 |
| GET | `/api/codes?codeGroupIds=...` | 여러 코드 그룹 조회 |

---

## 마이그레이션 완료 ✅

- ✅ `V4__add_code_tables.sql` 추가
- ✅ 12개 코드 그룹 생성
- ✅ 58개 코드 데이터 삽입
- ✅ JPA Entity (`Code`, `CodeGroup`) 생성
- ✅ Repository, Service, Controller 구현
- ✅ 캐싱 지원 (`@Cacheable`)

---

## 다음 단계

1. **기존 Enum 제거**: User.UserStatus 등을 제거하고 String으로 변경
2. **검증 로직 추가**: Service 레이어에서 `CodeService.isValidCode()` 호출
3. **프론트엔드 연동**: 코드 API 호출하여 Select Box 렌더링
4. **Admin 기능**: 코드 관리 화면 구현 (CRUD)
5. **다국어 확장**: `TBL_CODE_I18N` 테이블 추가 (향후)

---

이제 **오타 걱정 없이** 안정적으로 상태/타입 관리가 가능합니다! 🎉

