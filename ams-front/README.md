# Ams Front-End

한영DS 그룹웨어 프론트엔드 애플리케이션

## 🏗️ 프로젝트 구조

Features 기반 아키텍처를 따르며, 도메인별로 기능을 모듈화합니다.

```
ams-front/
├── src/
│   ├── app/                    # 앱 코어
│   │   ├── layout/            # 레이아웃 컴포넌트
│   │   │   ├── Header.tsx     # 헤더 (로고, 알림, 사용자 정보)
│   │   │   ├── Sidebar.tsx    # 사이드바 메뉴
│   │   │   └── MainLayout.tsx # 메인 레이아웃 (Header + Sidebar + Outlet)
│   │   ├── providers/         # 글로벌 프로바이더
│   │   │   └── index.tsx      # QueryClient + BrowserRouter
│   │   └── router/            # 라우팅
│   │       ├── index.tsx      # 라우트 정의
│   │       └── guards/        # 라우트 가드
│   │           └── AuthGuard.tsx  # 인증 가드
│   ├── shared/                # 공유 모듈
│   │   ├── api/               # 공통 API
│   │   │   ├── http.ts        # Axios 인스턴스 (인터셉터, 토큰 갱신 포함)
│   │   │   └── error.ts       # 에러 처리 유틸리티
│   │   ├── events/            # 도메인 이벤트
│   │   │   └── domainEvents.ts # 이벤트 버스 (데이터 갱신 동기화)
│   │   ├── queryKeys.ts       # Query Key 표준 정의
│   │   └── utils/             # 공통 유틸리티
│   │       └── converter.ts   # 데이터 변환 유틸리티
│   ├── features/              # 도메인별 기능 모듈 (Features 기반)
│   │   ├── auth/              # 인증
│   │   │   └── api/           # 인증 API
│   │   ├── hr/                # 인사관리
│   │   │   ├── api/           # HR API (부서, 직원, 직위, 근로형태 등)
│   │   │   ├── components/    # HR 컴포넌트
│   │   │   └── hooks/         # HR 커스텀 훅
│   │   ├── approval/          # 전자결재
│   │   ├── attendance/        # 근태/휴가
│   │   ├── mail/              # 메일
│   │   ├── schedule/          # 일정
│   │   ├── contacts/          # 주소록
│   │   ├── user/              # 사용자 프로필
│   │   ├── file/              # 파일 관리
│   │   └── common/            # 공통 기능 (공통코드 등)
│   ├── pages/                 # 페이지 컴포넌트
│   │   ├── login/             # 로그인 페이지
│   │   ├── home/              # 홈 대시보드
│   │   ├── hr/                # 인사관리 페이지
│   │   ├── mail/              # 메일 페이지
│   │   ├── approval/          # 전자결재 페이지
│   │   ├── attendance/        # 근태/휴가 페이지
│   │   ├── schedule/          # 일정 페이지
│   │   ├── contacts/          # 주소록 페이지
│   │   └── settings/          # 설정 페이지
│   ├── components/            # 공통 컴포넌트
│   │   ├── ui/                # shadcn UI 컴포넌트
│   │   ├── common/            # 공통 컴포넌트 (DatePicker, ImageWithFallback 등)
│   │   └── tabulator/         # Tabulator 그리드 컴포넌트
│   │       ├── TabulatorGrid.tsx
│   │       ├── TabulatorTreeGrid.tsx
│   │       ├── columns/       # 컬럼 정의
│   │       ├── editors/       # 에디터
│   │       ├── formatters/    # 포맷터
│   │       └── renderers/     # 렌더러
│   ├── store/                 # 상태 관리 (Zustand)
│   │   ├── useAuthStore.ts    # 인증 상태
│   │   └── useLoginRedirect.ts # 로그인 리다이렉트
│   ├── hooks/                 # 전역 커스텀 훅
│   │   ├── useOrganizationTree.ts
│   │   └── useToast.ts
│   ├── assets/                # 정적 자산
│   │   └── styles/
│   │       └── globals.css    # 글로벌 스타일 (Tailwind 커스텀)
│   ├── App.tsx                # 앱 루트 컴포넌트
│   ├── main.tsx               # 앱 엔트리 포인트
│   └── index.css              # 메인 CSS (Tailwind imports)
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🛠️ 기술 스택

### 코어
- **React 18.3.1** - UI 라이브러리
- **TypeScript 5.2.2** - 타입 안정성
- **Vite 6.3.5** - 빌드 도구

### 상태 관리
- **React Query 3.39.3** - 서버 상태 관리 (향후 마이그레이션 예정)
- **Zustand 4.5.2** - 클라이언트 상태 관리
- **도메인 이벤트 버스** - 데이터 갱신 동기화 (PR6)

### 라우팅 & 네트워킹
- **React Router 6.23.0** - 라우팅
- **Axios 1.6.8** - HTTP 클라이언트 (인터셉터, 자동 토큰 갱신)

### UI
- **Tailwind CSS 4.1.17** - 스타일링
- **Radix UI** - 접근성 높은 UI 프리미티브
- **shadcn/ui** - 재사용 가능한 UI 컴포넌트
- **Lucide React** - 아이콘
- **Tabulator Tables 6.3.1** - 그리드 컴포넌트
- **Recharts 2.15.2** - 차트 라이브러리
- **Framer Motion** - 애니메이션

### 폼 & 유틸리티
- **React Hook Form 7.55.0** - 폼 관리
- **Day.js** - 날짜 처리
- **Crypto-JS** - 암호화

## 📦 설치 및 실행

### 의존성 설치
```bash
npm install
# 또는
pnpm install
```

### 개발 서버 실행
```bash
# 로컬 개발 환경 (기본)
npm start
# 또는
npm start -- --mode localDev

# 개발 환경
npm start:dev

# QA 환경
npm start:qa

# 프로덕션 환경
npm start:prod
```
개발 서버: http://localhost:3000 (자동으로 브라우저 열림)

### 프로덕션 빌드
```bash
# 로컬 개발 빌드
npm run build

# 개발 환경 빌드
npm run build:dev

# QA 환경 빌드
npm run build:qa

# 프로덕션 빌드
npm run build:prod
```

### 빌드 미리보기
```bash
npm run preview        # localDev 모드
npm run preview:dev    # development 모드
npm run preview:qa     # qa 모드
npm run preview:prod   # production 모드
```

## 🔑 주요 기능

### 1. 인증 시스템
- Zustand를 이용한 토큰 관리
- LocalStorage 영구 저장
- Axios 인터셉터를 통한 자동 토큰 주입
- **자동 토큰 갱신**: Access Token 만료 시 Refresh Token으로 자동 갱신
- 401/403 에러 시 자동 로그아웃 및 리다이렉트
- 토큰 갱신 중 요청 큐잉 처리

### 2. 라우팅
- React Router v6 기반
- AuthGuard로 보호된 라우트
- Lazy loading을 통한 코드 스플리팅
- 레이아웃 기반 중첩 라우팅

### 3. API 레이어
- Axios 인스턴스 (`src/shared/api/http.ts`)
- Request/Response 인터셉터
- 자동 토큰 주입 및 갱신
- 에러 핸들링 유틸리티
- FormData 자동 처리

### 4. 상태 관리
- **서버 상태**: React Query 3.39.3
  - 자동 캐싱
  - 백그라운드 리페치
- **클라이언트 상태**: Zustand
  - 인증 정보 (토큰, 사용자)
  - UI 상태
- **도메인 이벤트 시스템** (PR6)
  - 데이터 변경 시 관련 컴포넌트 자동 갱신
  - 이벤트 버스를 통한 크로스 컴포넌트 동기화

### 5. Features 기반 아키텍처
- 도메인별 기능 모듈화 (`src/features/`)
- 각 feature는 독립적인 api, components, hooks 포함
- 코드 재사용성 및 유지보수성 향상

### 6. Tabulator 그리드
- 고성능 데이터 그리드 컴포넌트
- 트리 그리드 지원
- 인라인 편집 기능
- 커스텀 에디터, 포맷터, 렌더러

#### 그리드 헤더 스타일 (`src/components/tabulator/tabulator-custom.css`)

헤더는 **스카이·블루그레이** 기반의 세련된 톤으로 통일되어 있습니다.

| 항목 | 적용 값 |
|------|--------|
| **배경** | 위→아래 미세 그라데이션: `#f8fafc` → `#eef4f9` → `#e6eef6` (채도 낮은 블루그레이) |
| **하단선** | muted `#cbdae8` |
| **글자** | slate-700 `#334155` |
| **글자 굵기** | 600 (정돈된 느낌) |
| **글자 간격** | 0.02em |
| **컬럼 배경** | transparent (헤더 그라데이션이 통째로 노출) |
| **컬럼 구분선** | `rgba(203, 218, 232, 0.85)` |
| **range-highlight** | slate-400 20% 투명 오버레이 |

**의도**: 그라데이션으로 입체감을 주고, 블루그레이로 고급스럽게 맞춤. 굵기·색·선을 절제해 덜 튀고 정돈된 인상으로 통일.

## 🎨 디자인 시스템

### 색상
- Primary: `#2A4B9B` (한영DS 블루)
- Secondary: `#1FC5A8` (포인트 민트)
- Background: `#F9FAFB` (라이트 그레이)

### 컴포넌트
- shadcn/ui 기반
- Radix UI 프리미티브
- Tailwind CSS 유틸리티

## 🗂️ 경로 별칭 (Path Aliases)

tsconfig.json과 vite.config.ts에 설정된 경로 별칭:

```typescript
@/*           → src/*
@shared/*     → src/shared/*        # 공유 모듈 (API, 이벤트, 유틸리티)
@features/*   → src/features/*      # 도메인별 기능 모듈
@app/*        → src/app/*           # 앱 코어 (라우터, 레이아웃, 프로바이더)
@api/*        → src/api/*           # (레거시, 사용 안 함)
@components/* → src/components/*    # 공통 컴포넌트
@pages/*      → src/pages/*         # 페이지 컴포넌트
@store/*      → src/store/*         # 상태 관리 (Zustand)
@hooks/*      → src/hooks/*         # 전역 커스텀 훅
@utils/*      → src/utils/*         # (레거시, 사용 안 함)
@assets/*     → src/assets/*        # 정적 자산
@common/*     → src/common/*        # (레거시, 사용 안 함)
@types/*      → src/types/*         # (레거시, 사용 안 함)
@constants/*  → src/constants/*     # (레거시, 사용 안 함)
```

**권장 사용법**:
- 도메인별 API: `@features/{domain}/api/`
- 공통 API: `@shared/api/`
- 도메인별 컴포넌트: `@features/{domain}/components/`
- 공통 컴포넌트: `@components/`

## 🔐 환경 변수

환경별 `.env` 파일 생성:

```env
# .env.localDev (로컬 개발 환경)
VITE_API_BASE_URL=http://localhost:8080/api

# .env.development (개발 환경)
VITE_API_BASE_URL=http://dev-api.ams.com/api

# .env.qa (QA 환경)
VITE_API_BASE_URL=http://qa-api.ams.com/api

# .env.production (프로덕션 환경)
VITE_API_BASE_URL=https://api.ams.com/api
```

**참고**: 백엔드 서버는 기본적으로 `http://localhost:8080`에서 실행됩니다.

## 📱 주요 페이지

### 인증
- `/login` - 로그인 페이지

### 메인
- `/` - 홈 대시보드

### 인사관리 (HR)
- `/hr` - 인사관리 메인 (조직도, 직원, 직위, 근로형태, 근무관리, 인사설정)
  - 조직도 관리
  - 직원 관리 (일괄 추가/수정)
  - 직위 관리
  - 근로형태 관리
  - 근무관리 (연차, 휴직, 근태 등)
  - 인사설정 (휴가, 급여, 근로규칙 등)

### 업무
- `/mail` - 메일 (Lazy loaded)
- `/approval` - 전자결재 (Lazy loaded)
- `/attendance` - 근태/휴가 (Eager loaded)
- `/schedule` - 일정 (Lazy loaded)
- `/contacts` - 주소록 (Lazy loaded)
- `/board` - 게시판 (준비중)

### 설정
- `/settings` - 설정 (Lazy loaded)
  - 프로필 설정
  - 기본 설정
  - 캘린더 설정
  - 결재 설정

## 🧪 개발 가이드

### 새 Feature 추가 (권장)
1. `src/features/[feature-name]/` 디렉토리 생성
2. 하위 구조 생성:
   ```
   features/[feature-name]/
   ├── api/           # API 함수
   ├── components/    # 컴포넌트
   ├── hooks/         # 커스텀 훅
   └── types/         # 타입 정의 (선택)
   ```
3. `src/pages/[feature-name]/` 에 페이지 컴포넌트 생성
4. `src/app/router/index.tsx`에 라우트 추가
5. 필요시 Sidebar에 메뉴 아이템 추가

### 새 API 호출 추가
1. `src/features/[domain]/api/` 하위에 API 파일 생성
2. `src/shared/api/http.ts`의 axios 인스턴스 사용
3. 커스텀 훅으로 래핑 (`src/features/[domain]/hooks/`)
4. 도메인 이벤트 emit으로 데이터 갱신 동기화 (필요시)

### 도메인 이벤트 사용 (데이터 갱신 동기화)
```typescript
import { emit, on, off } from '@shared/events/domainEvents';

// 이벤트 발생 (Write 작업 후)
emit('EMPLOYEES_LIST_CHANGED');

// 이벤트 구독 (Hook에서)
useEffect(() => {
  const handleChange = () => refetch();
  on('EMPLOYEES_LIST_CHANGED', handleChange);
  return () => off('EMPLOYEES_LIST_CHANGED', handleChange);
}, []);
```

### 전역 상태 추가
1. `src/store/` 하위에 Zustand 스토어 생성
2. 필요시 LocalStorage 영구 저장

### Tabulator 그리드 사용
```typescript
import { TabulatorGrid } from '@components/tabulator';

<TabulatorGrid
  columns={columns}
  data={data}
  onDataChange={handleDataChange}
/>
```

## 📝 코딩 컨벤션

- **컴포넌트**: PascalCase (예: `LoginPage.tsx`)
- **함수/변수**: camelCase (예: `handleLogin`)
- **상수**: UPPER_SNAKE_CASE (예: `API_BASE_URL`)
- **파일명**: 컴포넌트는 PascalCase, 유틸은 camelCase

## 🚀 배포

```bash
# 환경별 빌드
npm run build:dev    # 개발 환경
npm run build:qa     # QA 환경
npm run build:prod   # 프로덕션 환경
```

빌드 결과물: `build/` 디렉토리

## 📋 린팅 & 포맷팅

```bash
# ESLint 실행
npm run lint

# Prettier 체크
npm run check-prettier

# Prettier 자동 수정
npm run prettier
```

**참고**: Husky + lint-staged로 커밋 전 자동 린팅/포맷팅이 실행됩니다.

## 📚 주요 문서

- [PR6: Frontend Data Refresh & Consistency](docs/pr/PR6-frontend-refresh.md) - 도메인 이벤트 시스템
- [Toast Implementation](docs/toast-implementation.md) - 토스트 알림 구현 가이드

## 📄 라이선스

한영DS 내부 프로젝트

