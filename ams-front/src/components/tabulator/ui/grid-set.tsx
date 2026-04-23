// src/components/tabulator/ui/grid-set.tsx
import type { ReactNode } from 'react';
import { useMemo, useRef, useState } from 'react';
import type { Options } from 'tabulator-tables';
import type { TgColumnDefinition } from '@components/tabulator/types/types';

import { GridToolbar } from '@components/tabulator/ui/grid-toolbar';
import { TabulatorGrid } from '@components/tabulator/TabulatorGrid';

type AnyRef<T> = { current: T };

type GridSetGridEvents = {
  cellEdited?: (cell: any) => void;
  cellEditing?: (cell: any) => void;
  cellEditCancelled?: (cell: any) => void;
  rowClick?: (e: any, row: any) => void;
  cellClick?: (e: any, cell: any) => void;
  rowMouseDown?: (e: any, row: any) => void;
  cellMouseDown?: (e: any, cell: any) => void;
  tableBuilt?: (table: any) => void;
  checkedChange?: (args: { keys: string[]; rows: any[]; count: number }) => void;
};

type GridSetProps<T> = {
  className?: string;
  toolbarClassName?: string;
  gridClassName?: string;

  grid: {
    data: T[];
    columns: TgColumnDefinition[];
    options?: Partial<Options>;
    canEdit?: boolean;
    showNo?: boolean;
    showCheck?: boolean;
    autoSelectEditedRow?: boolean;
    events?: GridSetGridEvents;
  };

  toolbar?: {
    showGridActions?: boolean;
    onSave?: () => void;
    onDelete?: () => void;
    onAdd?: () => void;
    leftExtras?: ReactNode;
    rightExtras?: ReactNode;
  };

  tableRef?: AnyRef<any | null>;
  onCheckedCountChange?: (count: number) => void;
};

export const GridSet = <T extends Record<string, any>>({
  className,
  toolbarClassName,
  gridClassName,
  grid,
  toolbar,
  tableRef: externalTableRef,
  onCheckedCountChange,
}: GridSetProps<T>) => {
  const innerTableRef = useRef<any | null>(null);
  const [checkedCount, setCheckedCount] = useState(0);

  const canEdit = grid.canEdit ?? true;
  const selectionEnabled = grid.showCheck === true;
  const showGridActions = toolbar?.showGridActions ?? true;

  const autoSelectEditedRowResolved = grid.autoSelectEditedRow ?? grid.showCheck ?? false;

  const toggleCheckAll = () => {
    const t = innerTableRef.current;
    if (!t) return;

    try {
      const allRows = t.getRows?.() ?? [];
      const selected = t.getSelectedRows?.() ?? [];
      const allSelected = allRows.length > 0 && selected.length === allRows.length;

      if (allSelected) t.deselectRow?.();
      else t.selectRow?.();
    } catch {}
  };

  const mergedEvents = useMemo(() => {
    const ev = grid.events;

    return {
      ...ev,
      tableBuilt: (t: any) => {
        innerTableRef.current = t;
        if (externalTableRef) externalTableRef.current = t;
        ev?.tableBuilt?.(t);
      },
      checkedChange: (args: { keys: string[]; rows: any[]; count: number }) => {
        setCheckedCount(args.count);
        onCheckedCountChange?.(args.count);
        ev?.checkedChange?.(args);
      },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grid.events, externalTableRef, onCheckedCountChange]);

  const toolbarProps = {
    showGridActions,
    selectionEnabled,
    onToggleCheckAll: toggleCheckAll,
    canEdit,
    checkedCount,
    totalCount: Array.isArray(grid.data) ? grid.data.length : 0,

    ...(toolbarClassName ? { className: toolbarClassName } : {}),
    ...(toolbar?.leftExtras != null ? { leftExtras: toolbar.leftExtras } : {}),
    ...(toolbar?.rightExtras != null ? { rightExtras: toolbar.rightExtras } : {}),

    ...(toolbar?.onSave ? { onSave: toolbar.onSave } : {}),
    ...(toolbar?.onDelete ? { onDelete: toolbar.onDelete } : {}),
    ...(toolbar?.onAdd ? { onAdd: toolbar.onAdd } : {}),
  };

  const gridProps = {
    className: 'h-full',
    data: grid.data,
    columns: grid.columns,
    canEdit,
    showNo: grid.showNo ?? true,
    showCheck: grid.showCheck ?? false,
    autoSelectEditedRow: autoSelectEditedRowResolved,
    events: mergedEvents,
    ...(grid.options ? { options: grid.options } : {}),
  } as const;

  return (
    <div className={['flex flex-col flex-1 min-h-0', className ?? ''].join(' ')}>
      <GridToolbar {...toolbarProps} />

      <div className={gridClassName ?? 'flex-1 min-h-0'}>
        <TabulatorGrid {...gridProps} />
      </div>
    </div>
  );
};
