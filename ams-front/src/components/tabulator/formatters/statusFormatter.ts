import { CellComponent } from 'tabulator-tables';

/**
 * 행 상태를 표시하는 공통 formatter
 * - _isAdding: 신규 (초록색)
 * - _isModified: 수정됨 (파란색)
 */
export const statusFormatter = (cell: CellComponent): string => {
  const rowData = cell.getRow().getData() as any;

  if (rowData._isAdding) {
    return '<span style="color: #16A34A; font-weight: 600; font-size: 13px;">I</span>';
  }

  if (rowData._isModified) {
    return '<span style="color: #B45309; font-weight: 600; font-size: 13px;">U</span>';
  }

  return '';
};

/**
 * 상태 컬럼 업데이트 헬퍼 함수
 */
export const updateStatusCell = (row: any, isModified: boolean = true): void => {
  const statusCell = row.getCell('status');
  if (statusCell && isModified) {
    (statusCell as any).getElement().innerHTML =
      '<span style="color: #B45309; font-weight: 600; font-size: 13px;">U</span>';
  }
};
