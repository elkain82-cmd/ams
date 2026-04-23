# Ams Backend - 시작 가이드

## 프로젝트 구성 완료 ✅

Spring Boot 3.2.1 + PostgreSQL 기반 그룹웨어 백엔드 API 서버가 구성되었습니다.

## 구성된 내용

### 1. 프로젝트 구조
```
ams-back/
├── src/main/java/com/ams/
│   ├── AmsApplication.java          ✅ 메인 애플리케이션
│   ├── global/                         ✅ 전역 설정 (Config, Security, Exception, Audit)
│   ├── domain/                         ✅ 도메인 (User, Auth 등)
│   └── infrastructure/                 ✅ 파일 저장소
├── src/main/resources/
│   ├── application.yml                 ✅ 설정 파일
│   ├── application-dev.yml             ✅ 개발 환경
│   ├── application-prod.yml            ✅ 운영 환경
│   └── db/migration/                   ✅ Flyway 마이그레이션
│       ├── V1__init_schema.sql        ✅ 스키마 (32개 테이블)
│       ├── V2__add_indexes.sql        ✅ 인덱스
│       └── V3__insert_seed_data.sql   ✅ 초기 데이터
├── docs/
│   ├── database-design.md              ✅ DB 설계 문서
│   ├── erd.md                          ✅ ERD 다이어그램
│   └── architecture.md                 ✅ 아키텍처 문서
├── pom.xml                             ✅ Maven 의존성
└── README.md                           ✅ 프로젝트 README
```

### 2. 핵심 기능
- ✅ **JWT 인증**: Access Token (15분) + Refresh Token (7일)
- ✅ **멀티테넌시**: COMPANY_ID 기반 데이터 격리
- ✅ **JPA Auditing**: 생성/수정자 자동 추적 (SAVE_USER, UPDATE_USER)
- ✅ **공통 응답 포맷**: `ApiResponse<T>`
- ✅ **전역 예외 처리**: GlobalExceptionHandler
- ✅ **Swagger 문서화**: /swagger-ui.html
- ✅ **CORS 설정**: Web + Mobile 지원
- ✅ **파일 업로드**: 로컬 파일 시스템

### 3. 데이터베이스 (PostgreSQL)
- ✅ 32개 테이블 설계 완료
- ✅ 테이블명: `TBL_` 접두사 + 대문자
- ✅ 감사 컬럼: `SAVE_DATE`, `SAVE_USER`, `UPDATE_DATE`, `UPDATE_USER`
- ✅ 멀티테넌시: `COMPANY_ID` 컬럼
- ✅ 조직장 기반 결재: `TBL_DEPARTMENTS.MANAGER_ID`
- ✅ Mobile 지원: `TBL_USER_DEVICES` (Push 알림)

---

## 시작하기

### 1단계: PostgreSQL 설치 및 데이터베이스 생성

```bash
# PostgreSQL 설치 (Windows)
# https://www.postgresql.org/download/windows/ 에서 다운로드

# 또는 Docker 사용
docker run --name ams-postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:14

# PostgreSQL 접속
psql -U postgres

# 데이터베이스 생성
CREATE DATABASE ams_dev;
CREATE USER ams_user WITH PASSWORD 'ams_password';
GRANT ALL PRIVILEGES ON DATABASE ams_dev TO ams_user;
\q
```

### 2단계: application-dev.yml 수정 (필요시)

`src/main/resources/application-dev.yml` 파일에서 DB 설정 확인:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/ams_dev
    username: postgres
    password: postgres  # 실제 비밀번호로 변경
```

### 3단계: 프로젝트 빌드 및 실행

```bash
# 의존성 설치 및 빌드 (Windows)
gradlew.bat clean build

# 애플리케이션 실행 (개발 모드)
gradlew.bat bootRun

# Windows에서 한글 로그가 깨지면: UTF-8 콘솔로 실행 (권장)
.\run-utf8.ps1

# 또는 JAR 실행
java -jar build/libs/ams-back-0.0.1-SNAPSHOT.jar
```

### 4단계: 애플리케이션 확인

✅ **서버 시작**: http://localhost:8080  
✅ **Swagger UI**: http://localhost:8080/swagger-ui.html  
✅ **API Docs**: http://localhost:8080/api-docs  
✅ **Health Check**: http://localhost:8080/actuator/health

---

## 테스트 계정

Seed 데이터가 자동으로 생성됩니다:

| User ID | Password | Role | Department |
|---------|----------|------|------------|
| admin | password123 | 관리자 | 최상위 조직 |
| user1 | password123 | 일반 사용자 | 프론트엔드팀 |
| user2 | password123 | 일반 사용자 | 백엔드팀 |
| hrmanager | password123 | HR 관리자 | 인사팀 |

---

## API 테스트

### 1. 로그인

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "admin",
    "password": "password123",
    "deviceType": "WEB"
  }'
```

**응답 예시**:
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "accessToken": "eyJhbGciOiJIUzUxMiJ9...",
    "refreshToken": "eyJhbGciOiJIUzUxMiJ9...",
    "userId": 1,
    "userName": "관리자",
    "email": "admin@ams.com"
  }
}
```

### 2. 인증이 필요한 API 호출

```bash
curl -X GET http://localhost:8080/api/user/me \
  -H "Authorization: Bearer {accessToken}"
```

---

## Swagger로 API 테스트

1. **Swagger UI 접속**: http://localhost:8080/swagger-ui.html
2. **로그인 API 호출**: `/api/auth/login` 엔드포인트에서 로그인
3. **토큰 복사**: 응답에서 `accessToken` 복사
4. **Authorize 버튼 클릭**: 우측 상단의 자물쇠 아이콘 클릭
5. **토큰 입력**: `Bearer {accessToken}` 형식으로 입력 (Bearer는 자동 추가됨)
6. **인증된 API 테스트**: 이제 모든 보호된 API를 테스트할 수 있습니다

---

## 프론트엔드 연동

### React (Web)

```javascript
// API 호출 예시
const response = await fetch('http://localhost:8080/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    userId: 'admin',
    password: 'password123',
    deviceType: 'WEB'
  })
});

const result = await response.json();
if (result.success) {
  // 토큰 저장
  localStorage.setItem('accessToken', result.data.accessToken);
  localStorage.setItem('refreshToken', result.data.refreshToken);
}

// 인증이 필요한 API 호출
const token = localStorage.getItem('accessToken');
const response2 = await fetch('http://localhost:8080/api/user/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### React Native (Mobile)

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// 로그인
const response = await fetch('http://192.168.1.100:8080/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    userId: 'admin',
    password: 'password123',
    deviceType: 'MOBILE'
  })
});

const result = await response.json();
if (result.success) {
  // 토큰 저장
  await AsyncStorage.setItem('accessToken', result.data.accessToken);
  await AsyncStorage.setItem('refreshToken', result.data.refreshToken);
}

// 인증이 필요한 API 호출
const token = await AsyncStorage.getItem('accessToken');
const response2 = await fetch('http://192.168.1.100:8080/api/user/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

---

## 다음 단계

### 도메인 구현 (우선순위 순)

1. **User/Auth** ✅ (완료)
   - 로그인/로그아웃 ✅
   - 토큰 재발급 ✅

2. **HR** (다음 단계)
   - 조직도 조회 (트리 구조)
   - 조직장 지정
   - 직원 관리

3. **Approval** (중요)
   - 결재 문서 작성/제출
   - **조직장 기반 결재선 자동 구성**
   - 결재/반려 처리

4. **Attendance**
   - 출퇴근 기록
   - 연차 관리
   - 휴가 신청 (결재 연동)

5. **Mail, Schedule, Contact, Board, Notification**
   - 각 도메인별 CRUD API 구현

### 개발 가이드

각 도메인 구현 시 다음 패턴을 따라주세요:

```
domain/{domain-name}/
├── api/          # Controller (REST API)
├── application/  # Service (비즈니스 로직)
├── domain/       # Entity (JPA)
├── repository/   # Repository (DB 접근)
└── dto/          # DTO (요청/응답)
```

**예시**: `domain/hr/api/DepartmentController.java`

```java
@RestController
@RequestMapping("/api/hr/departments")
@RequiredArgsConstructor
public class DepartmentController {
    
    private final DepartmentService departmentService;
    
    @GetMapping
    public ApiResponse<List<DepartmentDto>> getAllDepartments() {
        List<DepartmentDto> departments = departmentService.getAllDepartments();
        return ApiResponse.success(departments);
    }
}
```

---

## 문제 해결

### 1. Flyway 마이그레이션 실패

```bash
# 데이터베이스 초기화 (주의: 모든 데이터 삭제)
DROP DATABASE ams_dev;
CREATE DATABASE ams_dev;

# 애플리케이션 재시작
gradlew.bat bootRun
```

### 2. 포트 충돌 (8080이 이미 사용 중)

`application-dev.yml` 파일 수정:
```yaml
server:
  port: 8081  # 다른 포트로 변경
```

### 3. JWT Secret Key 경고

운영 환경에서는 반드시 환경 변수로 설정:
```bash
export JWT_SECRET=your-secret-key-at-least-256-bits-long
```

---

## 참고 문서

- [데이터베이스 설계](docs/database-design.md) - 전체 DB 스키마 및 설계 원칙
- [ERD 다이어그램](docs/erd.md) - Mermaid 형식의 ERD
- [아키텍처 문서](docs/architecture.md) - 프로젝트 구조 및 패턴
- [README](README.md) - 프로젝트 개요

---

## 기술 스택

- **Java**: 17
- **Framework**: Spring Boot 3.2.1
- **Security**: Spring Security 6 + JWT
- **Database**: PostgreSQL 14+
- **ORM**: Spring Data JPA + Hibernate
- **Migration**: Flyway
- **API Docs**: Springdoc OpenAPI 3 (Swagger)
- **Build**: Gradle

---

## 지원

문제가 발생하면 다음을 확인해주세요:

1. PostgreSQL이 실행 중인지 확인
2. `application-dev.yml`의 DB 설정 확인
3. Java 17 이상 설치 확인
4. 로그 확인: `logs/application.log`

Happy Coding! 🚀

