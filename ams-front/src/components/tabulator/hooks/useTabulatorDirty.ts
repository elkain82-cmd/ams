// src/components/tabulator/hooks/useTabulatorDirty.ts
import { useCallback } from 'react';

export const useTabulatorDirty = (tableRef: React.MutableRefObject<any>) => {
  const isDirty = useCallback(() => {
    const t = tableRef.current;
    if (!t) return false;

    return Number(t.getHistoryUndoSize() ?? 0) > 0;
  }, [tableRef]);

  const clearDirty = useCallback(() => {
    const t = tableRef.current;
    if (!t) return;

    try {
      t.clearHistory?.();
    } catch {}

    try {
      t.deselectRow?.();
    } catch {}
    try {
      t.clearHistory?.();
    } catch {}
    try {
      t.clearCellEdited?.();
    } catch {}
    try {
      t.clearEdited?.();
    } catch {}
  }, [tableRef]);

  return { isDirty, clearDirty };
};
