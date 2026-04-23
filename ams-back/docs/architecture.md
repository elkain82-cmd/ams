# Ams Backend Architecture

## 프로젝트 구조

```
ams-back/
├── src/main/java/com/ams/
│   ├── AmsApplication.java                    # 메인 애플리케이션
│   │
│   ├── global/                                   # 전역 설정 및 공통 기능
│   │   ├── config/                               # Spring 설정
│   │   │   ├── SecurityConfig.java              # Spring Security 설정
│   │   │   ├── WebConfig.java                   # CORS, Interceptor 설정
│   │   │   └── SwaggerConfig.java               # Swagger/OpenAPI 설정
│   │   │
│   │   ├── security/                             # 인증/인가
│   │   │   ├── jwt/                              # JWT 관련
│   │   │   │   ├── JwtTokenProvider.java        # JWT 토큰 생성/검증
│   │   │   │   ├── JwtAuthenticationFilter.java # JWT 인증 필터
│   │   │   │   └── JwtProperties.java           # JWT 설정 값
│   │   │   ├── TenantContext.java               # 멀티테넌시 컨텍스트
│   │   │   └── TenantFilter.java                # 멀티테넌시 필터
│   │   │
│   │   ├── exception/                            # 예외 처리
│   │   │   ├── GlobalExceptionHandler.java      # 전역 예외 핸들러
│   │   │   ├── ErrorCode.java                   # 에러 코드 정의
│   │   │   └── BusinessException.java           # 비즈니스 예외
│   │   │
│   │   ├── common/                               # 공통 유틸리티
│   │   │   ├── response/
│   │   │   │   ├── ApiResponse.java             # 공통 API 응답 포맷
│   │   │   │   └── PageResponse.java            # 페이징 응답 포맷
│   │   │   └── util/
│   │   │       └── (유틸리티 클래스들)
│   │   │
│   │   └── audit/                                # 감사(Audit)
│   │       ├── BaseEntity.java                  # 감사 컬럼 공통 엔티티
│   │       └── AuditorAwareImpl.java            # 현재 사용자 정보 제공
│   │
│   ├── domain/                                   # 도메인별 모듈
│   │   │
│   │   ├── user/                                 # ✅ 사용자 계정 & 권한
│   │   │   ├── api/
│   │   │   │   └── UserController.java          # 사용자 관리 API
│   │   │   ├── application/
│   │   │   │   └── UserService.java             # 사용자 관리 서비스
│   │   │   ├── domain/
│   │   │   │   ├── User.java                    # 사용자 엔티티
│   │   │   │   ├── Role.java                    # 역할 엔티티
│   │   │   │   └── UserRole.java                # 사용자-역할 매핑
│   │   │   ├── repository/
│   │   │   │   ├── UserRepository.java
│   │   │   │   ├── RoleRepository.java
│   │   │   │   └── UserRoleRepository.java
│   │   │   └── dto/
│   │   │       ├── UserDto.java
│   │   │       ├── UserCreateRequest.java
│   │   │       └── UserResponse.java
│   │   │
│   │   ├── auth/                                 # ✅ 인증 (로그인/토큰)
│   │   │   ├── api/
│   │   │   │   └── AuthController.java          # 인증 API
│   │   │   ├── application/
│   │   │   │   └── AuthService.java             # 인증 서비스
│   │   │   ├── domain/
│   │   │   │   └── RefreshToken.java            # 리프레시 토큰
│   │   │   ├── repository/
│   │   │   │   └── RefreshTokenRepository.java
│   │   │   └── dto/
│   │   │       ├── LoginRequest.java
│   │   │       └── TokenResponse.java
│   │   │
│   │   ├── hr/                                   # HR (조직/인사)
│   │   │   ├── api/
│   │   │   │   ├── DepartmentController.java    # 부서 관리 API
│   │   │   │   ├── EmployeeController.java      # 직원 관리 API
│   │   │   │   └── PositionController.java      # 직위 관리 API
│   │   │   ├── application/
│   │   │   │   ├── DepartmentService.java
│   │   │   │   └── EmployeeService.java
│   │   │   ├── domain/
│   │   │   │   ├── Department.java              # 부서 (조직장 포함)
│   │   │   │   ├── Position.java                # 직위
│   │   │   │   └── WorkType.java                # 근로형태
│   │   │   ├── repository/
│   │   │   │   ├── DepartmentRepository.java
│   │   │   │   ├── PositionRepository.java
│   │   │   │   └── WorkTypeRepository.java
│   │   │   └── dto/
│   │   │       ├── DepartmentDto.java
│   │   │       └── OrganizationTreeDto.java     # 조직도 트리
│   │   │
│   │   ├── mail/                                 # 메일
│   │   │   ├── api/
│   │   │   │   └── MailController.java
│   │   │   ├── application/
│   │   │   │   └── MailService.java
│   │   │   ├── domain/
│   │   │   │   ├── Mail.java                    # 메일
│   │   │   │   ├── MailRecipient.java           # 수신자
│   │   │   │   ├── MailFolder.java              # 폴더
│   │   │   │   └── MailAttachment.java          # 첨부파일
│   │   │   ├── repository/
│   │   │   └── dto/
│   │   │
│   │   ├── approval/                             # 전자결재
│   │   │   ├── api/
│   │   │   │   ├── ApprovalController.java
│   │   │   │   └── ApprovalFormController.java
│   │   │   ├── application/
│   │   │   │   ├── ApprovalService.java
│   │   │   │   └── ApprovalLineService.java     # 결재선 자동 구성
│   │   │   ├── domain/
│   │   │   │   ├── ApprovalDocument.java        # 결재 문서
│   │   │   │   ├── ApprovalLine.java            # 결재선
│   │   │   │   ├── ApprovalForm.java            # 결재 양식
│   │   │   │   └── ApprovalAttachment.java      # 첨부파일
│   │   │   ├── repository/
│   │   │   └── dto/
│   │   │
│   │   ├── attendance/                           # 근태/휴가
│   │   │   ├── api/
│   │   │   │   ├── AttendanceController.java
│   │   │   │   └── LeaveController.java
│   │   │   ├── application/
│   │   │   │   ├── AttendanceService.java
│   │   │   │   └── LeaveService.java
│   │   │   ├── domain/
│   │   │   │   ├── AttendanceRecord.java        # 출퇴근 기록
│   │   │   │   ├── LeaveType.java               # 휴가 유형
│   │   │   │   ├── LeaveBalance.java            # 연차 잔여
│   │   │   │   └── LeaveRequest.java            # 휴가 신청
│   │   │   ├── repository/
│   │   │   └── dto/
│   │   │
│   │   ├── schedule/                             # 일정
│   │   │   ├── api/
│   │   │   │   └── ScheduleController.java
│   │   │   ├── application/
│   │   │   │   └── ScheduleService.java
│   │   │   ├── domain/
│   │   │   │   ├── Calendar.java                # 캘린더
│   │   │   │   ├── Event.java                   # 일정
│   │   │   │   └── EventAttendee.java           # 참석자
│   │   │   ├── repository/
│   │   │   └── dto/
│   │   │
│   │   ├── contact/                              # 주소록
│   │   │   ├── api/
│   │   │   │   └── ContactController.java
│   │   │   ├── application/
│   │   │   │   └── ContactService.java
│   │   │   ├── domain/
│   │   │   │   ├── Contact.java                 # 주소록
│   │   │   │   ├── ContactTag.java              # 태그
│   │   │   │   └── ContactTagMapping.java       # 태그 매핑
│   │   │   ├── repository/
│   │   │   └── dto/
│   │   │
│   │   ├── board/                                # 게시판
│   │   │   ├── api/
│   │   │   │   └── BoardController.java
│   │   │   ├── application/
│   │   │   │   └── BoardService.java
│   │   │   ├── domain/
│   │   │   │   ├── Board.java                   # 게시판
│   │   │   │   ├── Post.java                    # 게시글
│   │   │   │   └── PostAttachment.java          # 첨부파일
│   │   │   ├── repository/
│   │   │   └── dto/
│   │   │
│   │   └── notification/                         # 알림
│   │       ├── api/
│   │       │   └── NotificationController.java
│   │       ├── application/
│   │       │   └── NotificationService.java
│   │       ├── domain/
│   │       │   └── Notification.java            # 알림
│   │       ├── repository/
│   │       └── dto/
│   │
│   └── infrastructure/                           # 기술 인프라
│       ├── file/                                 # 파일 저장소
│       │   ├── FileStorageService.java          # 인터페이스
│       │   ├── LocalFileStorageService.java     # 로컬 구현
│       │   └── S3FileStorageService.java        # S3 구현 (향후)
│       │
│       ├── cache/                                # 캐시
│       │   ├── CacheService.java
│       │   └── RedisCacheService.java           # Redis 구현 (향후)
│       │
│       ├── mail/                                 # 메일 발송
│       │   ├── MailSender.java                  # 인터페이스
│       │   └── SmtpMailSender.java              # SMTP 구현
│       │
│       └── notification/                         # Push 알림
│           ├── PushNotificationService.java     # 인터페이스
│           ├── FcmPushService.java              # Firebase FCM 구현
│           └── ApnsPushService.java             # Apple APNS 구현
│
└── src/main/resources/
    ├── application.yml                           # 메인 설정
    ├── application-dev.yml                       # 개발 환경 설정
    ├── application-prod.yml                      # 운영 환경 설정
    └── db/
        └── migration/                            # Flyway 마이그레이션
            ├── V1__init_schema.sql              # 스키마 초기화
            ├── V2__insert_seed_data.sql         # 초기 데이터
            └── V3__add_indexes.sql              # 인덱스 추가
```

## 레이어 아키텍처

### 1. Presentation Layer (API)
- **Controller**: REST API 엔드포인트
- HTTP 요청/응답 처리
- 입력 검증 (`@Valid`)
- `ApiResponse<T>` 포맷으로 응답

### 2. Application Layer (Service)
- **Service**: 비즈니스 로직
- 트랜잭션 관리 (`@Transactional`)
- 여러 Repository 조합
- 도메인 이벤트 발행

### 3. Domain Layer (Entity)
- **Entity**: 도메인 모델
- 비즈니스 규칙 캡슐화
- JPA 엔티티 매핑
- 불변성 유지

### 4. Infrastructure Layer
- **Repository**: 데이터 접근
- Spring Data JPA 사용
- 쿼리 메서드 정의
- Custom Repository 구현

## 핵심 설계 패턴

### 1. 멀티테넌시
```java
// TenantFilter: JWT에서 COMPANY_ID 추출 → ThreadLocal 저장
TenantContext.setCurrentTenant(companyId);

// Repository: 자동으로 WHERE COMPANY_ID = ? 조건 추가
@Query("SELECT u FROM User u WHERE u.companyId = :#{T(com.ams.global.security.TenantContext).getCurrentTenant()}")
List<User> findAll();
```

### 2. JPA Auditing
```java
// BaseEntity: 모든 엔티티가 상속
@MappedSuperclass
public abstract class BaseEntity {
    @CreatedDate
    private LocalDateTime saveDate;
    
    @CreatedBy
    private Long saveUser;
    
    @LastModifiedDate
    private LocalDateTime updateDate;
    
    @LastModifiedBy
    private Long updateUser;
}

// SecurityContext에서 자동으로 사용자 ID 추출
```

### 3. JWT 인증
```java
// JwtAuthenticationFilter: 요청 헤더에서 JWT 추출
String token = request.getHeader("Authorization").substring("Bearer ".length());

// JwtTokenProvider: 토큰 검증 및 Authentication 생성
Authentication auth = jwtTokenProvider.getAuthentication(token);
SecurityContextHolder.getContext().setAuthentication(auth);
```

### 4. 공통 응답 포맷
```java
// 모든 API 응답은 ApiResponse<T> 형태
{
  "success": true,
  "message": "Success",
  "data": { ... }
}

// 에러 응답
{
  "success": false,
  "message": "User not found",
  "errorCode": "USER_NOT_FOUND"
}
```

### 5. 전역 예외 처리
```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ApiResponse<Void>> handleBusinessException(BusinessException e) {
        return ResponseEntity
            .status(e.getErrorCode().getHttpStatus())
            .body(ApiResponse.error(e.getMessage(), e.getErrorCode().getCode()));
    }
}
```

## 도메인별 주요 기능

### User Domain
- 사용자 계정 관리 (CRUD)
- 비밀번호 변경/초기화
- 프로필 이미지 업로드
- 역할(Role) 부여/회수

### Auth Domain
- 로그인 (JWT 발급)
- 로그아웃 (리프레시 토큰 삭제)
- 토큰 재발급 (리프레시 토큰)

### HR Domain
- 조직도 관리 (트리 구조)
- 조직장 지정 (결재선 자동 구성)
- 직위/근로형태 관리

### Approval Domain
- 결재 문서 작성/제출
- **조직장 기반 결재선 자동 구성**
- 결재/반려 처리
- 결재 양식 관리

### Attendance Domain
- 출퇴근 기록
- 연차 관리
- 휴가 신청 (결재 연동)

### Mail Domain
- 메일 송수신
- 폴더 관리
- 첨부파일 업로드/다운로드

### Schedule Domain
- 일정 CRUD
- 캘린더 관리
- 참석자 초대

### Contact Domain
- 주소록 CRUD
- 태그 관리

### Board Domain
- 게시판/게시글 CRUD
- 첨부파일 업로드

### Notification Domain
- 알림 생성/조회
- Push 알림 발송 (FCM)

## Infrastructure

### File Storage
```java
public interface FileStorageService {
    String store(MultipartFile file);
    byte[] load(String fileId);
    void delete(String fileId);
}

// 로컬 파일 시스템
public class LocalFileStorageService implements FileStorageService { ... }

// AWS S3 (향후)
public class S3FileStorageService implements FileStorageService { ... }
```

### Push Notification
```java
public interface PushNotificationService {
    void sendPush(Long userId, String title, String message);
}

// Firebase Cloud Messaging
public class FcmPushService implements PushNotificationService { ... }
```

## 보안

### 인증
- JWT 기반 (HS512)
- Access Token: 15분
- Refresh Token: 7일

### 인가
- Spring Security
- `@PreAuthorize("hasRole('ADMIN')")`

### CORS
- Web: http://localhost:3000
- Mobile: http://192.168.x.x:19006

## 성능 최적화

### 페이징
```java
@GetMapping
public ApiResponse<PageResponse<UserDto>> getUsers(Pageable pageable) {
    Page<User> users = userService.getUsers(pageable);
    return ApiResponse.success(PageResponse.from(users));
}
```

### N+1 문제 해결
```java
@Query("SELECT u FROM User u JOIN FETCH u.department")
List<User> findAllWithDepartment();
```

### 캐싱 (향후)
- Redis를 사용한 조직도 캐싱
- 읽지 않은 알림 개수 캐싱

## 테스트 전략

### Unit Test
- Service 레이어 테스트
- Mockito로 의존성 Mock

### Integration Test
- Controller 레이어 테스트
- `@SpringBootTest` + `MockMvc`

### Repository Test
- `@DataJpaTest`
- H2 In-memory DB 사용

## API 문서

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- 모든 API는 Swagger로 자동 문서화
- JWT 토큰 테스트 가능

## 배포

### 빌드
```bash
mvn clean package -Pproduction
```

### 실행
```bash
java -jar target/ams-back-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

### 환경 변수
```bash
export DB_HOST=localhost
export DB_PORT=5432
export DB_NAME=ams
export DB_USERNAME=ams_user
export DB_PASSWORD=ams_password
export JWT_SECRET=your-secret-key-min-256-bits
```

## 다음 단계

1. ✅ 프로젝트 구조 및 설정
2. ✅ Global 패키지 (Config, Security, Exception, Audit)
3. ✅ User/Auth 도메인
4. ⏳ 나머지 도메인 구현
5. ⏳ Infrastructure 구현
6. ⏳ DDL 스크립트 및 Flyway Migration
7. ⏳ 초기 Seed 데이터
8. ⏳ 단위 테스트 작성
9. ⏳ API 통합 테스트
10. ⏳ 문서화 (API 명세, 개발 가이드)

