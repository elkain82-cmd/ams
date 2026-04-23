import { AnyCell } from '@components/tabulator/types/types';

// ======================================================
// ✅ 화면상 "가장 위/왼쪽" invalid cell을 고르는 로직
// ======================================================
const getCellDomPos = (cell: AnyCell) => {
  try {
    const el = cell?.getElement?.() as HTMLElement | null;
    const r = el?.getBoundingClientRect?.();
    if (!r) return { top: Number.POSITIVE_INFINITY, left: Number.POSITIVE_INFINITY };
    return { top: r.top, left: r.left };
  } catch {
    return { top: Number.POSITIVE_INFINITY, left: Number.POSITIVE_INFINITY };
  }
};

// validator 있는 셀만 모으기
const collectCellsWithValidator = (rowComps: any[]) => {
  const out: AnyCell[] = [];

  for (const row of rowComps ?? []) {
    const cells: AnyCell[] = row?.getCells?.() ?? [];
    for (const cell of cells) {
      const def = cell?.getColumn?.()?.getDefinition?.() ?? {};
      if (def.validator != null) out.push(cell);
    }
  }
  return out;
};

// Promise 포함 validate -> boolean
const validateCellToBool = async (cell: AnyCell) => {
  try {
    const r = await Promise.resolve(cell?.validate?.());
    return r === true;
  } catch {
    return false;
  }
};

/**
 * ✅ rowComps(보통 dirty row들)를 검증하고
 * - ok: 통과 여부
 * - firstBadCell: "화면상 가장 위/왼쪽" invalid 셀
 */
export const validateRowComps = async (rowComps: any[]) => {
  const cellsToValidate = collectCellsWithValidator(rowComps);
  if (cellsToValidate.length === 0) {
    return { ok: true, firstBadCell: null as AnyCell };
  }

  // 1) 모든 셀 validate(병렬)
  const results = await Promise.all(cellsToValidate.map(validateCellToBool));

  // 2) invalid 셀만 추리기
  const badCells: AnyCell[] = [];
  for (let i = 0; i < results.length; i += 1) {
    if (results[i] === false) badCells.push(cellsToValidate[i]);
  }

  if (badCells.length === 0) {
    return { ok: true, firstBadCell: null as AnyCell };
  }

  // 3) 화면상 top/left 기준 정렬 → 가장 위/왼쪽 선택
  badCells.sort((a, b) => {
    const pa = getCellDomPos(a);
    const pb = getCellDomPos(b);
    if (pa.top !== pb.top) return pa.top - pb.top;
    return pa.left - pb.left;
  });

  return { ok: false, firstBadCell: badCells[0] };
};

export const clearValidationFailFromCell = (cell: AnyCell) => {
  try {
    const el = cell?.getElement?.();
    el?.classList?.remove?.('tabulator-validation-fail');
  } catch {}
};

export const clearValidationFailFromRow = (rowComp: any) => {
  try {
    const cells: AnyCell[] = rowComp?.getCells?.() ?? [];
    for (const c of cells) clearValidationFailFromCell(c);
  } catch {}
};
