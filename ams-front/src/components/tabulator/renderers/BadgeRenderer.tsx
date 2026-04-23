import { CellComponent } from '../types/types';

export interface BadgeConfig {
  bgColor: string;
  textColor: string;
  label: string;
}

/**
 * 배지 렌더러
 */
export const badgeRenderer = (
  cell: CellComponent,
  getBadgeConfig: (value: any) => BadgeConfig,
): string => {
  const value = cell.getValue();
  const config = getBadgeConfig(value);

  return `<span class="inline-block px-2 py-1 rounded text-xs ${config.bgColor} ${config.textColor}">${config.label}</span>`;
};

/**
 * 상태 배지 렌더러 (공통코드 기반)
 */
export const statusBadgeRenderer = (
  cell: CellComponent,
  groupCode: string,
  getCodeName: (groupCode: string, detailCode: string) => string | null,
  getBadgeColor: (value: string) => { bg: string; text: string },
): string => {
  const value = cell.getValue();
  if (!value) return '-';

  const codeName = getCodeName(groupCode, String(value)) || String(value);
  const colors = getBadgeColor(String(value));

  return `<span class="inline-block px-2 py-1 rounded text-xs ${colors.bg} ${colors.text}">${codeName}</span>`;
};
