import { AnyCell } from '@components/tabulator/types/types';

const stripHtmlAndReqMark = (s: string) =>
  String(s ?? '')
    .replace(/<[^>]*>/g, '') // HTML 제거
    .replace(/^[\s*＊]+/, '') // 맨 앞 *, 공백 제거 (* 또는 전각 ＊)
    .trim();

export const getColTitle = (cell: AnyCell) => {
  try {
    const def = cell?.getColumn?.()?.getDefinition?.() ?? {};
    const raw = String(def.title ?? def.field ?? '');
    const title = stripHtmlAndReqMark(raw);
    return title || String(def.field ?? '');
  } catch {
    return '';
  }
};

// 은/는 조사 선택 (받침 유무)
const selectEunNeun = (word: string) => {
  const last = word.charAt(word.length - 1);
  const code = last.charCodeAt(0);
  // 한글 유니코드 범위 체크
  if (code < 0xac00 || code > 0xd7a3) return '은';
  // 받침 있으면 '은', 없으면 '는'
  return (code - 0xac00) % 28 > 0 ? '은' : '는';
};

export const buildValidationToastMessage = (cell: AnyCell) => {
  const field = String(cell?.getField?.() ?? '');
  const row = (cell?.getRow?.()?.getData?.() ?? {}) as any;

  if (field === 'hEndDay') return '종료일자는 시작일자보다 이전일 수 없습니다.';

  if (field === 'validFrom' || field === 'validTo') {
    const s = String(row?.validFrom ?? '').trim();
    const e = String(row?.validTo ?? '').trim();

    if (s && e) {
      const sn = Number(s.replace(/-/g, ''));
      const en = Number(e.replace(/-/g, ''));
      if (Number.isFinite(sn) && Number.isFinite(en) && en < sn) {
        return '종료일자는 시작일자보다 이전일 수 없습니다.';
      }
    }

    return '시작일자와 종료일자는 함께 입력해야 합니다.';
  }

  if (field === 'userHp') return '올바른 핸드폰 번호 형식이 아닙니다. (10-11자리)';
  if (field === 'email') return '올바른 이메일 형식이 아닙니다.';

  return buildRequiredMessageFromCell(cell);
};

// ✅ "OO은/는 필수입니다." 메시지 생성
export const buildRequiredMessageFromCell = (cell: AnyCell, fallback = '필수 항목') => {
  const title = getColTitle(cell) || fallback;
  const p = selectEunNeun(title);
  return `${title}${p} 필수입니다.`;
};
