import { AnyCell } from '@components/tabulator/types/types';

export const focusCell = (cell: AnyCell) => {
  try {
    cell?.getRow?.()?.scrollTo?.();
  } catch {}
  try {
    cell?.edit?.();
  } catch {}
};
