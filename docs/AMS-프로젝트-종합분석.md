# AMS 프로젝트 종합 분석

> 분석일: 2026-03-31

## 전체 모노레포 구조

```
ams/
├── ams-back/        # Spring Boot 3 백엔드
├── ams-front/       # React 18 SPA 프론트엔드
├── docs/              # 공용 문서
└── .cursor/rules/     # Cursor 규칙 (.mdc)
```

---

## 1. 백엔드 (ams-back)

### 기술 스택

- **Java 17** + **Spring Boot 3.2.1** + **Gradle**
- **DB**: PostgreSQL + Spring Data JPA/Hibernate
- **마이그레이션**: Flyway 10.4.1 (V1 ~ V14, 13개 스크립트)
- **인증**: JWT (jjwt 0.12.3) + BCrypt + Stateless 세션
- **API 문서**: springdoc-openapi (Swagger UI)
- **기타**: Lombok, commons-codec, Spring Mail, Actuator

### 아키텍처

**지향**: Clean Architecture (Controller -> UseCase -> Domain -> Port -> Infrastructure)

**실제**: 도메인별 성숙도가 다른 하이브리드

- `user` 도메인: Port/Adapter 패턴 적용 (UserQueryPort, UserCommandPort + Adapter)
- 기타 도메인: 전통적 레이어드 (Service + Repository 직접 사용)

```mermaid
flowchart LR
  subgraph cleanArch [Clean Architecture 흐름]
    Controller --> UseCase --> Domain --> PortInterface --> InfraAdapter
  end
  subgraph layered [레이어드 흐름 - 일부 도메인]
    Controller2[Controller] --> Service --> JpaRepository
  end
```

### 패키지 구조

```
com.ams/
├── domain/
│   ├── auth/           # 로그인/로그아웃/토큰 재발급
│   ├── user/           # 사용자 CRUD
│   ├── company/        # 회사(테넌트) 관리
│   ├── department/     # 조직 트리
│   ├── position/       # 직급
│   ├── duty/           # 직무
│   ├── worktype/       # 근무유형
│   ├── workplan/       # 교대/근무 계획
│   ├── hrsettings/     # 근무상태, 휴일, 휴가유형, 국경일 동기화
│   ├── leave/          # 연차/월차/휴직
│   ├── batch/          # 배치 실행/이력
│   ├── approval/       # 결재 설정/양식/문서
│   ├── mail/           # 메일 계정/발송/수신(IMAP)/예약
│   ├── common/code/    # 공통 코드(ComCd)
│   └── contact/        # 연락처 (엔티티만 존재, 컨트롤러 없음)
├── global/             # Security, Exception, Config, Audit, 페이징
└── infrastructure/     # 파일 스토리지, 외부 API, Persistence Adapter
```

### 주요 API 엔드포인트

| Prefix | 컨트롤러 |
|--------|---------|
| `/api/auth` | AuthController |
| `/api/users` | UserController |
| `/api/companies` | CompanyController |
| `/api/departments` | DepartmentController |
| `/api/positions` | PositionController |
| `/api/duties` | DutyController |
| `/api/work-types` | WorkTypeController |
| `/api/work-plans` | WorkPlanController |
| `/api/hr-settings` | HrSettingsController |
| `/api/leave` | LeaveController |
| `/api/admin/batch` | BatchController |
| `/api/mails` | MailController |
| `/api/mail-accounts` | MailAccountController |
| `/api/mail-signatures` | MailSignatureController |
| `/api/common-codes` | ComCdController |
| `/api/approval/*` | ApprovalSetting/Form/Document/AdminController |
| `/api/files` | FileController (infrastructure) |

### 멀티 테넌시

- JWT 클레임에서 `companyId` 추출 -> `TenantFilter` -> `TenantContext` (ThreadLocal)
- 애플리케이션 레벨 테넌트 식별 (스키마 분리 아님)

### 스케줄링 / 배치

- `@EnableScheduling` 활성화
- 메일 예약 발송: 매 분 실행
- 연차/월차 배치: 월/일 단위 크론
- 국경일 동기화: 연말 크론 (한국천문연구원 API 연동)

### 환경 프로필

| 프로필 | 포트 | Flyway | 비고 |
|--------|------|--------|------|
| `local` (기본) | 8010 | enabled | 개발용 |
| `dev` | - | disabled | 개발 서버 |
| `prod` | - | disabled | 운영, graceful shutdown |

### 테스트

- JUnit 5 + H2 (testRuntime), `@SpringBootTest` 미사용
- 주로 순수 단위 테스트 구성, JaCoCo 미적용

---

## 2. 프론트엔드 (ams-front)

### 기술 스택

- **React 18** + **TypeScript** + **Vite 6** (SWC)
- **스타일**: Tailwind CSS 4 + shadcn/ui 스타일 (Radix UI + CVA + tailwind-merge)
- **상태**: Zustand (persist) + React Query v3 (설치만, 실사용 미미)
- **HTTP**: Axios (인터셉터 기반 토큰 관리)
- **라우팅**: react-router-dom v6
- **폼**: react-hook-form
- **차트/그리드/에디터**: recharts, tabulator-tables, TinyMCE
- **테스트**: Vitest + Testing Library + jsdom
- **패키지 매니저**: pnpm

### 아키텍처

**지향**: Page -> Feature -> Hook -> API -> UI Component

```mermaid
flowchart TB
  subgraph app [App Shell]
    Providers --> Router --> AuthGuard --> MainLayout
  end
  subgraph pages [Pages]
    LoginPage
    HomePage
    MailPage
    HRPage
    ApprovalPage
    AttendancePage
    SchedulePage
    ContactsPage
    SettingsPage
  end
  subgraph features [Features]
    AuthFeature[auth/]
    MailFeature[mail/]
    HRFeature[hr/]
    ApprovalFeature[approval/]
    ContactsFeature[contacts/]
  end
  subgraph shared [Shared]
    HttpClient[api/http.ts]
    StoreAuth[store/useAuthStore]
    UIComponents[components/ui/ - 46개]
  end
  Router --> pages
  pages --> features
  features --> HttpClient
  features --> UIComponents
```

### 라우트 구성

| 경로 | 페이지 | 로딩 |
|------|--------|------|
| `/login` | LoginPage | eager |
| `/` | HomePage | eager |
| `/mail` | MailPage | **lazy** |
| `/approval` | ApprovalPage | **lazy** |
| `/attendance` | AttendancePage | eager |
| `/schedule` | SchedulePage | **lazy** |
| `/contacts` | ContactsPage | **lazy** |
| `/settings` | SettingsPage | **lazy** |
| `/hr/*` | HRPage (내부 state로 서브 전환) | eager |
| `/board` | 준비중 플레이스홀더 | - |

인증 구간: `AuthGuard` -> `MainLayout` + `<Outlet />`

### 인증 흐름

```mermaid
sequenceDiagram
  participant User
  participant LoginPage
  participant AuthAPI
  participant Zustand
  participant HttpInterceptor

  User->>LoginPage: 로그인 시도
  LoginPage->>AuthAPI: POST /api/auth/login
  AuthAPI-->>LoginPage: accessToken + refreshToken + user
  LoginPage->>Zustand: setTokens, setUser (persist -> localStorage)
  Note over HttpInterceptor: 이후 모든 요청에 Bearer 토큰 자동 첨부
  HttpInterceptor->>HttpInterceptor: 401 발생 시 refresh 시도
  HttpInterceptor->>AuthAPI: POST /api/auth/refresh
  alt refresh 성공
    AuthAPI-->>HttpInterceptor: 새 토큰
  else refresh 실패
    HttpInterceptor->>Zustand: logout -> /login 리다이렉트
  end
```

- 세션 타임아웃: `SessionProvider`에서 JWT 만료 임박 모달 + idle 30분 자동 로그아웃

### UI 시스템

- shadcn/ui 패턴: `src/components/ui/` (46개 컴포넌트)
- 아이콘: lucide-react
- 토스트: sonner
- 다크 모드: CSS 변수 정의 있으나 `ThemeProvider` 미연결 (불완전)

### 테스트

- Vitest + jsdom + Testing Library
- `__tests__/` 디렉터리 패턴 (주로 mail feature에 집중)

---

## 3. FE-BE 도메인 매핑

```mermaid
flowchart LR
  subgraph fe [프론트엔드 Pages/Features]
    feAuth[auth]
    feMail[mail]
    feHR[hr - 인사관리]
    feApproval[approval]
    feAttendance[attendance]
    feSchedule[schedule]
    feContacts[contacts]
    feSettings[settings]
  end
  subgraph be [백엔드 Domains]
    beAuth[auth]
    beMail[mail]
    beUser[user]
    beCompany[company]
    beDept[department]
    bePosition[position]
    beDuty[duty]
    beWorktype[worktype]
    beHRSettings[hrsettings]
    beLeave[leave]
    beBatch[batch]
    beWorkplan[workplan]
    beApproval[approval]
    beContact[contact]
    beComCd[common/code]
  end

  feAuth --- beAuth
  feMail --- beMail
  feHR --- beUser
  feHR --- beCompany
  feHR --- beDept
  feHR --- bePosition
  feHR --- beDuty
  feHR --- beWorktype
  feHR --- beHRSettings
  feHR --- beLeave
  feHR --- beBatch
  feAttendance --- beWorkplan
  feSchedule --- beWorkplan
  feApproval --- beApproval
  feContacts --- beContact
  feSettings --- beComCd
```

---

## 4. 주요 특이사항 / 개선 포인트

### 백엔드

- **보안 주의**: `SecurityConfig`에서 `/api/mails/**`, `/api/files/**`, `/api/admin/batch/**` 가 **permitAll** (인증 없이 접근 가능)
- **미구현 엔드포인트**: `/api/ping` (SecurityConfig에 등록, 컨트롤러 없음), `/api/auth/signup` (허용 목록에 있으나 핸들러 없음)
- **아키텍처 불일치**: 일부 도메인만 Port/Adapter 패턴, 나머지는 레이어드 혼용
- **자격 증명 평문**: `build.gradle` Flyway 블록, `application-*.yml`에 키/비밀번호 평문 존재
- **JaCoCo 미적용**: 테스트 커버리지 측정 도구 없음

### 프론트엔드

- **React Query 미활용**: 설치 + Provider만 있고 `useQuery`/`useMutation` 실사용 없음
- **다크 모드 불완전**: CSS 변수는 정의되어 있으나 `ThemeProvider` 미연결
- **레거시 API 경로**: `src/api/`와 `src/features/*/api/` 병존
- **tsconfig alias 미사용**: `@common/*`, `@utils/*` alias 정의되어 있으나 해당 디렉터리 없음
- **테스트 편중**: mail feature에 집중, 다른 도메인 테스트 부족

---

## 5. Cursor 규칙 분석 (.cursor/rules/)

총 **6개** `.mdc` 규칙 파일이 존재하며, 모두 **한/영 이중 표기**로 작성되어 있다.

### 규칙 목록 및 적용 범위

| 파일 | 적용 대상 | alwaysApply | 핵심 내용 |
|------|-----------|-------------|-----------|
| `AMS-Repo-Boundary.mdc` | 전체 | **true** | FE/BE 경계 분리, API 계약 규칙 |
| `AMS-Git-Language-Policy.mdc` | 전체 | **true** | 커밋 한국어(UTF-8), PR 영어, PowerShell UTF-8 우회 |
| `AMS-Mobile-RN-APK-Rules.mdc` | 전체 | **true** | RN 빌드 4단계 강제, APK 복사 경로 |
| `AMS-Backend-Rules.mdc` | `ams-back/**` | false | 레이어링, 트랜잭션, DTO, 커서 페이지네이션, Flyway, N+1, 재시작 안전 |
| `AMS-Frontend-Rules.mdc` | `ams-front/**` | false | Page->Feature->Hook->API->UI, 배치 규칙, Tabulator 공통화, 커서 페이지네이션 |
| `AMS-DB-Naming-Audit.mdc` | `ams-back/**/db/migration/**` | false | TBL_ 네이밍, 엔터티 분류 약어, 감사 필드 4종 강제 |

### 5-1. 전역 규칙 (alwaysApply: true) - 3개

**AMS-Repo-Boundary** - 레포 경계 강제
- 프론트 작업 -> `ams-front/**`만 수정
- 백엔드 작업 -> `ams-back/**`만 수정
- 양쪽 동시 수정은 사용자가 명시한 경우만 허용
- 엔드포인트/필드를 임의로 만들지 않고, 불명확하면 "PROPOSED" 표시

**AMS-Git-Language-Policy** - Git/언어 정책
- 커밋 메시지: **한국어 + UTF-8** (PowerShell에서는 임시 파일 -> `git commit -F` -> 삭제)
- PR 제목: **영어**
- AWS 설명: **영어**

**AMS-Mobile-RN-APK-Rules** - React Native 빌드
- 4단계 필수 순서: Metro 리셋 -> 앱 제거 -> 캐시 정리 -> 재빌드 (생략 불가)
- APK 복사는 명시적 요청 시에만 `D:\88.develop\apk`로

### 5-2. 백엔드 규칙 (globs: ams-back/**)

**AMS-Backend-Rules** - 백엔드 아키텍처/운영 규칙
- **레이어링 강제**: Controller(HTTP만) -> UseCase(비즈니스+트랜잭션) -> Domain(엔티티/VO) -> Repository
- **금지**: Controller에 비즈니스 로직, Entity 직접 노출, Domain이 Infra에 의존
- **DTO**: Request/Response 분리 필수
- **커서 페이지네이션 (키셋/Seek)**:
  - 안정 정렬 + 타이브레이커 필수
  - cursor는 불투명(인코딩), limit 기본 20/최대 100, limit+1 조회로 nextCursor 산출
- **Flyway**: 적용된 마이그레이션 수정 금지, 새 버전 추가
- **N+1 방지**, 단위 테스트 필수
- **재시작 안전**: 기존 프로세스 종료 확인 후 재기동

### 5-3. 프론트엔드 규칙 (globs: ams-front/**)

**AMS-Frontend-Rules** - 프론트엔드 아키텍처 규칙
- **아키텍처 강제**: `Page -> Feature -> Hook -> API Layer -> UI Component`
- **파일 배치**:
  - 도메인 API/훅/컴포넌트: `src/@features/<domain>/...`
  - 공통 UI: `src/@components/ui/**`
  - 공통 컴포넌트: `src/@components/common/**`
- **금지**: 컴포넌트 내 직접 API 호출, JSX 내 비즈니스 로직, `any` 남용
- **필수**: loading / error / empty 상태 UI
- **레이아웃 공통화**: 2개 이상 공유 시 추출, "dumb" 컴포넌트 (슬롯/합성 기반)
- **Tabulator 공통화**: 2회 이상 반복 시 어댑터 래핑
- **커서 페이지네이션**: cursor는 불투명 문자열, 파싱 금지
- **Vite**: `import.meta.env` 사용 (`process.env` 금지), pnpm 기준

### 5-4. DB 네이밍/감사 규칙 (globs: db/migration/**)

**AMS-DB-Naming-Audit** - PostgreSQL/Flyway DDL 규칙
- **테이블 네이밍**: `TBL_<엔터티약어>_<분류약어>` (예: `TBL_PLAN_UPDT_H`)
- **금지**: `TB_` 접두어
- **엔터티 분류 약어**: M(Master), D(Detail), N(Transaction), H(History), R(Relationship), S(Summary), C(Code), L(Log), Q(Sequence), B(Backup), I(Interface), T(Temporary), E(ETL), P(Snapshot)
- **감사 필드 4종 필수**: `SAVE_DATE`, `SAVE_USER`, `UPDATE_DATE`, `UPDATE_USER`
- **반려 기준**: 감사 필드 누락, NULL/NOT NULL 미명시, 과도한 VARCHAR

---

## 6. 규칙 vs 실제 코드 — 갭 분석

### 규칙 준수 현황

```mermaid
flowchart TB
  subgraph compliant [준수]
    R1["Repo Boundary - FE/BE 분리"]
    R2["Git Policy - 커밋 한국어"]
    R3["BE Flyway - 마이그레이션 사용"]
    R4["FE Vite - import.meta.env 사용"]
    R5["FE 아키텍처 - Page/Feature/Hook 구조"]
  end
  subgraph partial [부분 준수]
    P1["BE 레이어링 - user만 Port/Adapter, 나머지 레이어드"]
    P2["FE 파일 배치 - 규칙은 @features, 실제는 features"]
    P3["FE loading/error - 일부 페이지만 구현"]
    P4["DB 네이밍 - 기존 테이블 일부 TB_ 가능성"]
  end
  subgraph gap [미준수/격차]
    G1["FE React Query - 설치만, 실사용 없음"]
    G2["FE 레거시 API - src/api/ 병존"]
    G3["FE Tabulator 공통화 - 미확인"]
    G4["BE 단위 테스트 - SpringBootTest 미사용, 커버리지 없음"]
    G5["FE tsconfig alias - @common/@utils 디렉터리 없음"]
  end
```

### 주요 격차 상세

- **FE 경로 표기 불일치**: 규칙에는 `src/@features`, `src/@components`로 `@` 접두어를 쓰지만, 실제 디렉터리는 `src/features`, `src/components` (vite alias `@features` -> `src/features`로 매핑하므로 import는 일치하나, 규칙 문서와 물리 경로가 다름)
- **BE Clean Architecture**: 규칙은 UseCase/Port 패턴을 강제하나, 실제로는 `user` 도메인만 적용되고 나머지는 Service+Repository 직접 사용
- **커서 페이지네이션**: FE/BE 양쪽 규칙에 상세 명세가 있으나, 실제 구현 여부는 도메인별로 다를 수 있음
