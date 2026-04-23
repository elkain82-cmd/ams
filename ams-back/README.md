# Ams Groupware Backend

Spring Boot 기반 그룹웨어 백엔드 API 서버

## 기술 스택

- **Java**: 17+
- **Framework**: Spring Boot 3.2.1
- **Database**: PostgreSQL 14+
- **ORM**: Spring Data JPA + Hibernate
- **Security**: Spring Security + JWT
- **API Documentation**: Springdoc OpenAPI 3 (Swagger)
- **Migration**: Flyway
- **Build Tool**: Gradle

## 프로젝트 구조

```
ams-back/
├── src/main/java/com/ams/
│   ├── AmsApplication.java
│   ├── global/                  # 전역 설정 및 공통 기능
│   │   ├── config/              # Spring 설정
│   │   ├── security/            # 인증/인가
│   │   ├── exception/           # 예외 처리
│   │   ├── common/              # 공통 유틸리티
│   │   └── audit/               # 감사 로그
│   ├── domain/                  # 도메인별 모듈
│   │   ├── user/                # 사용자 계정 & 권한
│   │   ├── auth/                # 인증
│   │   ├── hr/                  # HR
│   │   ├── mail/                # 메일
│   │   ├── approval/            # 전자결재
│   │   ├── attendance/          # 근태
│   │   ├── schedule/            # 일정
│   │   ├── contact/             # 주소록
│   │   ├── board/               # 게시판
│   │   └── notification/        # 알림
│   └── infrastructure/          # 기술 인프라
│       ├── file/                # 파일 저장소
│       ├── cache/               # 캐시
│       ├── mail/                # 메일 발송
│       └── notification/        # Push 알림
└── src/main/resources/
    ├── application.yml          # 메인 설정
    ├── application-dev.yml      # 개발 환경
    ├── application-prod.yml     # 운영 환경
    └── db/migration/            # Flyway 마이그레이션
```

## 시작하기

### 사전 요구사항

- Java 17 이상
- PostgreSQL 14 이상
- Maven 3.6 이상

### 데이터베이스 설정

```sql
-- PostgreSQL 데이터베이스 생성
CREATE DATABASE ams_dev;
CREATE USER ams_user WITH PASSWORD 'ams_password';
GRANT ALL PRIVILEGES ON DATABASE ams_dev TO ams_user;
```

### 애플리케이션 실행

```bash
# Windows
gradlew.bat clean build

# 개발 모드로 실행
gradlew.bat bootRun

# 또는
java -jar build/libs/ams-back-0.0.1-SNAPSHOT.jar --spring.profiles.active=dev
```

### API 문서 확인

애플리케이션 실행 후 다음 URL로 접속:

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs**: http://localhost:8080/api-docs

## 환경 변수 (운영 환경)

```bash
# Database
export DB_HOST=localhost
export DB_PORT=5432
export DB_NAME=ams
export DB_USERNAME=ams_user
export DB_PASSWORD=ams_password

# JWT
export JWT_SECRET=your-secret-key-min-256-bits

# CORS
export CORS_ALLOWED_ORIGINS=https://ams.com

# File Upload
export FILE_UPLOAD_DIR=/var/ams/uploads
```

## API 응답 포맷

모든 API 응답은 `ApiResponse<T>` 형태로 반환됩니다.

### 성공 응답

```json
{
  "success": true,
  "message": "Success",
  "data": {
    ...
  }
}
```

### 에러 응답

```json
{
  "success": false,
  "message": "User not found",
  "data": null,
  "errorCode": "USER_NOT_FOUND"
}
```

## 인증

JWT 기반 인증을 사용합니다.

### 로그인

```bash
POST /api/auth/login
Content-Type: application/json

{
  "userId": "user1",
  "password": "password",
  "deviceType": "WEB"
}
```

### 토큰 사용

```bash
GET /api/user/me
Authorization: Bearer {accessToken}
```

## 멀티 클라이언트 지원

- **Web**: React (포트 3000)
- **Mobile**: React Native

동일한 API를 사용하며, JWT 토큰으로 인증합니다.

## 개발 가이드

### 코드 스타일

- **패키지 구조**: 도메인 중심 (Domain-Driven)
- **레이어 분리**: Controller - Service - Repository
- **DTO 사용**: Entity를 직접 반환하지 않음
- **예외 처리**: GlobalExceptionHandler로 통일

### 새로운 도메인 추가

```
domain/
└── {domain-name}/
    ├── api/          # REST Controller
    ├── application/  # Service
    ├── domain/       # Entity
    ├── repository/   # Repository
    └── dto/          # DTO
```

## 테스트

```bash
# 전체 테스트 실행
gradlew.bat test

# 특정 테스트 실행
gradlew.bat test --tests AuthServiceTest
```

## 배포

```bash
# JAR 빌드
gradlew.bat clean build

# 실행
java -jar build/libs/ams-back-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

## 문서

- [데이터베이스 설계](docs/database-design.md)
- [ERD](docs/erd.md)
- [API 명세](docs/api-spec.md) (예정)
- [아키텍처](docs/architecture.md) (예정)

## 라이센스

Proprietary

