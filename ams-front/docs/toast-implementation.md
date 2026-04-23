# Toast 알림 시스템 구현

## 개요
하이웍스/지라처럼 상단에 잠시 나타났다 사라지는 토스트 알림 시스템을 구현했습니다.
저장/삭제/적용 등 트랜잭션 완료 시 사용자에게 피드백을 제공합니다.

## 기술 스택
- **Sonner**: React용 경량 토스트 라이브러리
- 이미 `package.json`에 설치되어 있음 (`"sonner": "^2.0.3"`)

## 구현 내용

### 1. Toaster 컴포넌트 추가
**파일**: `src/app/providers/index.tsx`

```tsx
import { Toaster } from '@components/ui/sonner';

<Toaster position="top-center" expand={false} richColors closeButton />
```

**설정**:
- `position="top-center"`: 상단 중앙에 표시
- `expand={false}`: 여러 토스트를 쌓지 않음
- `richColors`: success/error 등 타입별 색상 자동 적용
- `closeButton`: 닫기 버튼 표시

### 2. useToast Hook 생성
**파일**: `src/hooks/useToast.ts`

공통으로 사용할 수 있는 Toast Hook을 생성했습니다.

**사용 가능한 메서드**:
- `toast.success(message)` - 성공 메시지 (초록색, 3초)
- `toast.error(message)` - 에러 메시지 (빨간색, 4초)
- `toast.info(message)` - 정보 메시지 (파란색, 3초)
- `toast.warning(message)` - 경고 메시지 (노란색, 3.5초)
- `toast.promise(promise, messages)` - Promise 자동 처리

**사용 예시**:
```tsx
import { useToast } from '@/hooks/useToast';

function MyComponent() {
  const toast = useToast();
  
  const handleSave = async () => {
    try {
      await api.save();
      toast.success('저장되었습니다.');
    } catch (error) {
      toast.error('저장에 실패했습니다.');
    }
  };
  
  return <button onClick={handleSave}>저장</button>;
}
```

### 3. 기존 alert/confirm 변경

#### 변경 전 (alert 모달)
```tsx
alert("저장되었습니다.");
alert("저장에 실패했습니다.");
```

#### 변경 후 (Toast)
```tsx
const toast = useToast();

toast.success("저장되었습니다.");
toast.error("저장에 실패했습니다.");
```

#### confirm은 기존 AlertProvider 유지
중요한 확인이 필요한 경우는 모달 방식 유지:
```tsx
const { confirm } = useAlert();

confirm({
  title: "삭제 확인",
  message: "정말 삭제하시겠습니까?",
  type: "warning",
  onConfirm: async () => {
    await api.delete();
    toast.success("삭제되었습니다.");
  }
});
```

## 적용된 파일
- ✅ `WorkCodeSettings.tsx` - 근무 설정 (예제로 완전 적용)

## 향후 적용할 파일
다음 파일들에도 동일한 패턴으로 적용 예정:
- `LeaveSettings.tsx` - 휴가 설정
- `DailyWorkRuleSettings.tsx` - 일근무 규칙 설정
- `RemoteWorkSettings.tsx` - 재택근무 설정
- `PayrollSettings.tsx` - 급여 설정
- `ContractSettings.tsx` - 계약 설정
- `CertificateSettings.tsx` - 증명서 설정
- `AwayManagementSettings.tsx` - 외출 관리 설정
- `ScheduleSettings.tsx` - 스케줄 설정
- `EmployeesPage.tsx` - 임직원 페이지
- `WorkTypesPage.tsx` - 근무형태 페이지
- `PositionsPage.tsx` - 직책 페이지

## 사용 가이드라인

### 언제 Toast를 사용하나요?
✅ **Toast 사용**:
- 저장 성공/실패
- 삭제 성공/실패
- 적용 성공/실패
- 간단한 안내 메시지
- 백그라운드 작업 완료

❌ **Modal(AlertProvider) 사용**:
- 삭제 전 확인
- 중요한 의사결정이 필요한 경우
- 사용자의 명시적 동의가 필요한 경우
- 여러 옵션 중 선택이 필요한 경우

### 메시지 작성 가이드
- **간결하게**: "저장되었습니다", "삭제되었습니다"
- **명확하게**: 무엇이 성공/실패했는지 명시
- **긍정적으로**: 에러 메시지도 해결 방안 제시

## Promise Toast 활용 (고급)
```tsx
const toast = useToast();

toast.promise(
  api.save(),
  {
    loading: '저장 중...',
    success: '저장되었습니다.',
    error: '저장에 실패했습니다.'
  }
);
```

## 스타일 커스터마이징
필요시 `src/components/ui/sonner.tsx`에서 스타일 조정 가능:
```tsx
<Sonner
  theme={theme as ToasterProps["theme"]}
  className="toaster group"
  style={{
    "--normal-bg": "var(--popover)",
    "--normal-text": "var(--popover-foreground)",
    "--normal-border": "var(--border)",
  }}
/>
```

## 참고
- Sonner 공식 문서: https://sonner.emilkowal.ski/
- 모든 토스트는 자동으로 사라지며, 사용자가 직접 닫을 수도 있습니다.
- 토스트는 중복 방지 기능이 내장되어 있습니다.
