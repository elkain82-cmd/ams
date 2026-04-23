import { CellComponent } from '../types/types';

/**
 * 사용여부 배지 포맷터
 */
export const useYnFormatter = (
  cell: CellComponent,
  getCodeName?: (groupCode: string, detailCode: string) => string | null,
): string => {
  const value = cell.getValue();
  const useYn = value === 'Y' || value === true || value === 'true';

  let label: string;
  if (getCodeName) {
    label = getCodeName('USE_YN', useYn ? 'Y' : 'N') || (useYn ? '사용' : '미사용');
  } else {
    label = useYn ? '사용' : '미사용';
  }

  const bgColor = useYn ? 'bg-green-100' : 'bg-red-100';
  const textColor = useYn ? 'text-green-700' : 'text-red-700';

  return `<span class="inline-block px-2 py-1 rounded text-xs ${bgColor} ${textColor}">${label}</span>`;
};
