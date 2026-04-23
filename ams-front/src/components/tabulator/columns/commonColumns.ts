// src/components/tabulator/columns/commonColumns.ts
import type { ColumnDefinition } from 'tabulator-tables';
import type { TgColumnDefinition } from '@components/tabulator/types/types';

export type CommonColOpts = {
  stopPropagation?: boolean;
  frozen?: boolean;
  checkWidth?: number;
  noWidth?: number;
  noTitle?: string;
};

/** 체크박스(선택) 컬럼 */
export const buildCheckColumn = (opts: CommonColOpts = {}): TgColumnDefinition => {
  const { stopPropagation = true, frozen = true, checkWidth = 46 } = opts;

  return {
    title: '',
    field: '__tg_check__',
    width: checkWidth,
    hozAlign: 'center',
    headerHozAlign: 'center',
    headerSort: false,
    resizable: false,
    frozen,
    formatter: 'rowSelection' as any,
    titleFormatter: 'rowSelection' as any,
    cellClick: (e, cell) => {
      if (stopPropagation) e.stopPropagation();
      cell.getRow().toggleSelect();
    },
  } as ColumnDefinition as any;
};

/** 행번호(No) 컬럼 */
export const buildNoColumn = (opts: CommonColOpts = {}): TgColumnDefinition => {
  const { stopPropagation = false, frozen = true, noWidth = 50, noTitle = 'No' } = opts;

  return {
    title: noTitle,
    field: '__tg_no__',
    width: noWidth,
    hozAlign: 'center',
    headerHozAlign: 'center',
    headerSort: false,
    resizable: false,
    frozen,
    formatter: 'rownum' as any,
    cellClick: (e) => {
      if (stopPropagation) e.stopPropagation();
    },
  } as ColumnDefinition as any;
};
