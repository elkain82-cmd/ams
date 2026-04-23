import { CellComponent } from '../types/types';

/**
 * 기본 텍스트 포맷터 (null/undefined 처리)
 */
export const textFormatter = (cell: CellComponent, defaultValue: string = '-'): string => {
  const value = cell.getValue();
  if (value === null || value === undefined || value === '') {
    return defaultValue;
  }
  return String(value);
};

/**
 * 텍스트 자르기 포맷터
 */
export const textTruncateFormatter = (
  cell: CellComponent,
  maxLength: number,
  suffix: string = '...',
): string => {
  const value = cell.getValue();
  if (!value) return '-';

  const text = String(value);
  if (text.length <= maxLength) return text;

  return text.substring(0, maxLength) + suffix;
};

/**
 * 전화번호 포맷터
 */
export const phoneFormatter = (cell: CellComponent): string => {
  const value = cell.getValue();
  if (!value) return '-';

  const phone = String(value).replace(/[^0-9]/g, '');
  if (phone.length === 11) {
    return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
  }
  if (phone.length === 10) {
    return phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  }
  return phone;
};

/**
 * 이메일 포맷터 (검증 없이 그대로 표시)
 */
export const emailFormatter = (cell: CellComponent): string => {
  return textFormatter(cell);
};
