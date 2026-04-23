import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { CellComponent } from '../types/types';

dayjs.extend(relativeTime);

/**
 * 날짜 포맷터
 */
export const dateFormatter = (
  cell: CellComponent,
  format: string = 'YYYY-MM-DD',
  defaultValue: string = '-',
): string => {
  const value = cell.getValue();
  if (!value) return defaultValue;

  const date = dayjs(value);
  if (!date.isValid()) return defaultValue;

  return date.format(format);
};

/**
 * 날짜시간 포맷터
 */
export const datetimeFormatter = (
  cell: CellComponent,
  format: string = 'YYYY-MM-DD HH:mm:ss',
): string => {
  return dateFormatter(cell, format);
};

/**
 * 상대 시간 포맷터 (예: 3일 전, 2시간 전)
 */
export const relativeTimeFormatter = (cell: CellComponent): string => {
  const value = cell.getValue();
  if (!value) return '-';

  const date = dayjs(value);
  if (!date.isValid()) return '-';

  return date.fromNow();
};
