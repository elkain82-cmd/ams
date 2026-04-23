import { CellComponent } from '../types/types';

/**
 * 공통코드명 포맷터
 */
export const codeFormatter = (
  cell: CellComponent,
  groupCode: string,
  getCodeName: (groupCode: string, detailCode: string) => string | null,
  defaultValue?: string,
): string => {
  const value = cell.getValue();
  if (value === null || value === undefined || value === '') {
    return defaultValue ?? '-';
  }

  const codeName = getCodeName(groupCode, String(value));
  return codeName ?? defaultValue ?? String(value);
};

/**
 * 회사명 포맷터
 */
export const companyFormatter = (
  cell: CellComponent,
  getCompanyLabel: (cmpyCd: string) => string | null,
): string => {
  const value = cell.getValue();
  if (!value) return '-';

  const label = getCompanyLabel(String(value));
  return label ?? String(value);
};

/**
 * 코드 표시 포맷터 (code 태그 스타일)
 */
export const codeDisplayFormatter = (cell: CellComponent): string => {
  const value = cell.getValue();
  if (!value) return '-';

  return `<code class="bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-600">${String(value)}</code>`;
};
