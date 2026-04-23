import { AnyCell } from '@components/tabulator/types/types';

// ✅ Tabulator validator는 boolean만 리턴 (string 리턴 금지!)
export const requiredTrim = (_cell: AnyCell, value: any) => {
  return String(value ?? '').trim().length > 0;
};

// 선택 항목: 빈값 허용
export const mobileValidator = (_cell: AnyCell, value: any) => {
  const v = String(value ?? '').trim();
  if (!v) return true; // 선택 항목
  // 010-1234-5678 또는 01012345678 형태 허용 (10-11자리)
  const digits = v.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
};

export const emailValidator = (_cell: AnyCell, value: any) => {
  const v = String(value ?? '').trim();
  if (!v) return true; // 선택 항목
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
};

export const ymdRequiredValidator = (_cell: AnyCell, value: any) => {
  const v = String(value ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;

  const [yy, mm, dd] = v.split('-').map(Number);
  if (mm < 1 || mm > 12) return false;
  if (dd < 1 || dd > 31) return false;

  const dt = new Date(yy, mm - 1, dd);
  return dt.getFullYear() === yy && dt.getMonth() === mm - 1 && dt.getDate() === dd;
};

export const ymdOptionalValidator = (_cell: AnyCell, value: any) => {
  const v = String(value ?? '').trim();
  if (!v) return true;
  return ymdRequiredValidator(_cell, v);
};

// YYYY-MM-DD -> yyyymmdd number
const ymdNum = (v: any) => Number(String(v ?? '').replace(/-/g, ''));

// ✅ 종료일자(옵션): 값이 있으면 "형식 유효" + "시작일자보다 이전이면 실패"
export const ymdEndAfterStartValidator = (cell: AnyCell, value: any) => {
  const end = String(value ?? '').trim();
  if (!end) return true; // 종료일자는 선택

  // 종료일자 형식 자체가 틀리면 실패
  if (!ymdRequiredValidator(cell, end)) return false;

  const row = (cell?.getRow?.()?.getData?.() ?? {}) as any;
  const start = String(row?.hStartDay ?? '').trim();

  // 시작일자는 required 컬럼에서 별도 검증하므로, 여기서는 없으면 통과 처리
  if (!start) return true;

  // 시작일자 형식이 아직 유효하지 않으면(입력중) 여기서는 막지 말고 start쪽 validator가 잡게 둠
  if (!ymdRequiredValidator(cell, start)) return true;

  return ymdNum(end) >= ymdNum(start);
};

// ✅ normalizeYmd8 (입력 중에도 깨지지 않게)
export const normalizeYmd8 = (raw: any) => {
  const s = String(raw ?? '').trim();

  // 이미 완성 포맷이면 그대로
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  // 숫자만 뽑아 최대 8자리
  const d = s.replace(/\D/g, '').slice(0, 8);
  if (!d) return '';

  const y = d.slice(0, 4);
  const m = d.slice(4, 6);
  const dd = d.slice(6, 8);

  if (d.length <= 4) return y;
  if (d.length <= 6) return `${y}-${m}`;
  return `${y}-${m}-${dd}`;
};

// 숫자만 최대 8자리
export const ymdDigits = (raw: any) =>
  String(raw ?? '')
    .replace(/\D/g, '')
    .slice(0, 8);

// ✅ 중간 입력 표시용
export const ymdProgress = (raw: any) => {
  const d = ymdDigits(raw);
  if (!d) return '';

  const y = d.slice(0, 4);
  const m = d.slice(4, 6);
  const dd = d.slice(6, 8);

  if (d.length <= 4) return y;
  if (d.length <= 6) return `${y}-${m}`;
  return `${y}-${m}-${dd}`;
};

// ✅ 저장/검증 기준의 최종값(완성 8자리만 YYYY-MM-DD)
export const ymdFinal = (raw: any) => {
  const s = String(raw ?? '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  const d = ymdDigits(s);
  if (d.length !== 8) return '';

  const y = d.slice(0, 4);
  const m = d.slice(4, 6);
  const dd = d.slice(6, 8);
  return `${y}-${m}-${dd}`;
};

// 값이 비어있는데, otherField 값이 있으면 실패
export const requiredIfOtherFilled = (otherField: string) => (cell: any, value: any) => {
  const v = String(value ?? '').trim();
  const row = cell?.getRow?.()?.getData?.() ?? {};
  const other = String(row?.[otherField] ?? '').trim();

  if (other && !v) return false;
  return true;
};

// ✅ 종료일자(옵션): startFieldName을 받도록 일반화
export const ymdEndAfterStartByField = (startFieldName: string) => (cell: AnyCell, value: any) => {
  const end = String(value ?? '').trim();
  if (!end) return true;

  if (!ymdRequiredValidator(cell, end)) return false;

  const row = (cell?.getRow?.()?.getData?.() ?? {}) as any;
  const start = String(row?.[startFieldName] ?? '').trim();

  if (!start) return true;
  if (!ymdRequiredValidator(cell, start)) return true;

  return ymdNum(end) >= ymdNum(start);
};

export const composeValidators =
  (...fns: Array<(cell: any, value: any) => boolean>) =>
  (cell: any, value: any) => {
    for (const fn of fns) {
      if (!fn(cell, value)) return false;
    }
    return true;
  };

// ------------------------------
// ✅ datetime 유틸 (YYYY-MM-DD HH:mm:ss)
// ------------------------------
export const dtDigits = (raw: any) =>
  String(raw ?? '')
    .replace(/\D/g, '')
    .slice(0, 14);

export const dtProgress = (raw: any) => {
  const d = dtDigits(raw);
  if (!d) return '';

  const y = d.slice(0, 4);
  const m = d.slice(4, 6);
  const dd = d.slice(6, 8);
  const hh = d.slice(8, 10);
  const mi = d.slice(10, 12);
  const ss = d.slice(12, 14);

  if (d.length <= 4) return y;
  if (d.length <= 6) return `${y}-${m}`;
  if (d.length <= 8) return `${y}-${m}-${dd}`;
  if (d.length <= 10) return `${y}-${m}-${dd} ${hh}`;
  if (d.length <= 12) return `${y}-${m}-${dd} ${hh}:${mi}`;
  return `${y}-${m}-${dd} ${hh}:${mi}:${ss}`;
};

// ✅ 최종 확정값(완성 19자리만 허용)
export const dtFinal = (raw: any) => {
  const s = String(raw ?? '').trim();

  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(s)) {
    const [d, t] = s.split('T');
    const parts = t.split(':');
    const hh = parts[0];
    const mi = parts[1];
    const ss = parts[2] ?? '00';
    return `${d} ${hh}:${mi}:${ss}`;
  }

  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) return s;

  const d = dtDigits(s);
  if (d.length !== 14) return '';

  const y = d.slice(0, 4);
  const m = d.slice(4, 6);
  const dd = d.slice(6, 8);
  const hh = d.slice(8, 10);
  const mi = d.slice(10, 12);
  const ss = d.slice(12, 14);

  return `${y}-${m}-${dd} ${hh}:${mi}:${ss}`;
};

const dtToDate = (s: string) => {
  if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) return null;
  const [d, t] = s.split(' ');
  const [yy, mm, dd] = d.split('-').map(Number);
  const [hh, mi, ss] = t.split(':').map(Number);

  if (mm < 1 || mm > 12) return null;
  if (dd < 1 || dd > 31) return null;
  if (hh < 0 || hh > 23) return null;
  if (mi < 0 || mi > 59) return null;
  if (ss < 0 || ss > 59) return null;

  const dt = new Date(yy, mm - 1, dd, hh, mi, ss);

  if (
    dt.getFullYear() !== yy ||
    dt.getMonth() !== mm - 1 ||
    dt.getDate() !== dd ||
    dt.getHours() !== hh ||
    dt.getMinutes() !== mi ||
    dt.getSeconds() !== ss
  )
    return null;

  return dt;
};

export const dtRequiredValidator = (_cell: AnyCell, value: any) => {
  const v = String(value ?? '').trim();
  const f = dtFinal(v);
  if (!f) return false;
  return !!dtToDate(f);
};

export const dtOptionalValidator = (cell: AnyCell, value: any) => {
  const v = String(value ?? '').trim();
  if (!v) return true;
  return dtRequiredValidator(cell, v);
};

export const dtEndAfterStartByField = (startFieldName: string) => (cell: AnyCell, value: any) => {
  const endRaw = String(value ?? '').trim();
  if (!endRaw) return true;

  const end = dtFinal(endRaw);
  if (!end || !dtToDate(end)) return false;

  const row = (cell?.getRow?.()?.getData?.() ?? {}) as any;
  const startRaw = String(row?.[startFieldName] ?? '').trim();
  if (!startRaw) return true;

  const start = dtFinal(startRaw);
  const ds = start ? dtToDate(start) : null;
  const de = dtToDate(end);

  if (!ds || !de) return true;
  return de.getTime() >= ds.getTime();
};
