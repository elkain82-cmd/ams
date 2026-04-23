// src/components/tabulator/TabulatorGrid.tsx
import 'tabulator-tables/dist/css/tabulator.min.css';
import './tabulator-custom.css';
import { useEffect, useRef } from 'react';
import { TabulatorFull as TabulatorCore } from 'tabulator-tables';
import type { Options } from 'tabulator-tables';
import type { TgColumnDefinition } from '@components/tabulator/types/types';
import {
  applyEditingClasses,
  applyValidationHighlight,
  buildFinalColumns,
  clearEditingClasses,
  forceEndEdit,
  getRowKeyAndField,
  normalizeColumns,
  watchEditEndAndCleanup,
} from '@components/tabulator/utils/tabulatorGridUtils';

export type { TgColumnDefinition };

export type SelectionBehavior = 'default' | 'rowClickToggle' | 'checkOnly';

type TabulatorGridProps<T> = {
  data: T[];
  columns: TgColumnDefinition[];
  options?: Partial<Options>;
  canEdit?: boolean;
  showNo?: boolean;
  showCheck?: boolean;
  autoSelectEditedRow?: boolean;
  selectionBehavior?: SelectionBehavior;
  events?: {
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

  /** ??? ?? ?? ??? ???????? ???????? ???. deselectById: ????? ??? ??? ??????? ?? ??? */
  gridApiRef?: React.MutableRefObject<{
    getSelectedKeys: () => string[];
    getSelectedRows: () => any[];
    deselectById: (id: string | number) => void;
  } | null>;

  className?: string;
};

export const TabulatorGrid = <T extends Record<string, any>>({
  data,
  columns,
  options = {},
  canEdit = true,
  showNo = true,
  showCheck = false,
  events = {},
  autoSelectEditedRow,
  selectionBehavior,
  gridApiRef,
  className,
}: TabulatorGridProps<T>) => {
  const elRef = useRef<HTMLDivElement | null>(null);
  const tableRef = useRef<any>(null);
  const builtRef = useRef(false);
  const destroyedRef = useRef(false);
  const restoringSelectionRef = useRef(false);

  const latestColumnsRef = useRef(columns);
  const latestDataRef = useRef(data);
  latestColumnsRef.current = columns;
  latestDataRef.current = data;

  const latestEventsRef = useRef(events);
  latestEventsRef.current = events;

  const editingCellRef = useRef<any>(null);

  const touchedRef = useRef<Map<string, Set<string>>>(new Map());
  const selectedKeysRef = useRef<Set<string>>(new Set());

  const autoSelectEditedRowResolved = autoSelectEditedRow ?? showCheck;

  const emitCheckedChange = () => {
    const t = tableRef.current;
    const selected = (t?.getSelectedRows?.() ?? []).filter(Boolean);
    const keys = selected.map((r: any) => String(r?.getIndex?.() ?? '')).filter(Boolean);
    const data = latestDataRef.current ?? [];
    const rows = selected.map((r: any) => {
      const fromGetData = r?.getData?.();
      if (fromGetData && typeof fromGetData === 'object') return fromGetData;
      const idx = r?.getIndex?.();
      if (typeof idx === 'number' && idx >= 0 && data[idx]) return data[idx];
      return null;
    }).filter(Boolean);

    selectedKeysRef.current = new Set(keys);
    latestEventsRef.current.checkedChange?.({ keys, rows, count: keys.length });
  };

  const buildCols = (userCols: TgColumnDefinition[]) =>
    buildFinalColumns(userCols, showCheck, showNo);

  const markTouched = (cell: any) => {
    const { rowKey, field } = getRowKeyAndField(cell);
    if (!rowKey || !field) return;

    const map = touchedRef.current;
    const set = map.get(rowKey) ?? new Set<string>();
    set.add(field);
    map.set(rowKey, set);
  };

  const isTouched = (cell: any) => {
    const { rowKey, field } = getRowKeyAndField(cell);
    if (!rowKey || !field) return false;
    return touchedRef.current.get(rowKey)?.has(field) ?? false;
  };

  const shouldShowValidationUI = (cell: any) => {
    const { rowData } = getRowKeyAndField(cell);
    if (!rowData?.__isNew) return true;
    return isTouched(cell);
  };

  const collectAllTreeRows = (t: any) => {
    const roots = (t?.getRows?.() ?? []).filter(Boolean);
    const out: any[] = [];

    const walk = (row: any) => {
      out.push(row);
      const kids = (row?.getTreeChildren?.() ?? []).filter(Boolean);
      for (const k of kids) walk(k);
    };

    for (const r of roots) walk(r);
    return out;
  };

  useEffect(() => {
    if (!elRef.current) return;
    const root = elRef.current;

    destroyedRef.current = false;
    builtRef.current = false;

    const selectableRowsResolved =
      (options as any)?.selectableRows ?? (showCheck ? ('highlight' as any) : 1);
    const mergedSelectableIsSingle = selectableRowsResolved === 1;
    const blockReclickDeselect = (row: any) => {
      try {
        const t = row?.getTable?.();
        const selected = t?.getSelectedRows?.() ?? [];

        if (
          mergedSelectableIsSingle &&
          selected.length === 1 &&
          selected[0]?.getIndex?.() === row?.getIndex?.() &&
          row?.isSelected?.()
        ) {
          return false;
        }
      } catch {}
      return true;
    };
    const DEFAULT_OPTIONS: Partial<Options> = {
      index: '__rowKey' as any,
      height: '100%',
      layout: 'fitColumns',
      editTriggerEvent: 'click',
      placeholder: '?????? ??????.',
      validationMode: 'manual' as any,
      selectableRows: selectableRowsResolved as any,
      selectableRowsCheck: blockReclickDeselect as any,
      history: true,
    };

    const mergedOptions: Partial<Options> = {
      ...DEFAULT_OPTIONS,
      ...options,
    };

    const finalOptions: any = { ...mergedOptions };

    if (finalOptions.dataTree) {
      if (finalOptions.dataTreeChildField == null) finalOptions.dataTreeChildField = '_children';
      if (finalOptions.dataTreeChildIndent == null) finalOptions.dataTreeChildIndent = 24;
      if (finalOptions.dataTreeStartExpanded == null) finalOptions.dataTreeStartExpanded = true;

      if (finalOptions.dataTreeExpandElement == null)
        finalOptions.dataTreeExpandElement =
          "<span class='tg-tree-toggle tg-tree-collapsed' aria-hidden='true'></span>";

      if (finalOptions.dataTreeCollapseElement == null)
        finalOptions.dataTreeCollapseElement =
          "<span class='tg-tree-toggle tg-tree-expanded' aria-hidden='true'></span>";
    }

    const table = new TabulatorCore(elRef.current, {
      reactiveData: false,
      ...finalOptions,
      columns: normalizeColumns(buildCols(latestColumnsRef.current), canEdit),
      data: latestDataRef.current,
    });

    tableRef.current = table;

    const validateRaf = 0;

    const selectionBehaviorResolved =
      selectionBehavior ?? (showCheck ? 'rowClickToggle' : 'default');

    table.on?.('rowSelected', (row: any) => {
      try {
        const k = String(row?.getIndex?.() ?? '');
        if (!k) return;
        selectedKeysRef.current.add(k);

        if (!restoringSelectionRef.current) emitCheckedChange();
      } catch {}
    });

    table.on?.('rowDeselected', (row: any) => {
      try {
        const k = String(row?.getIndex?.() ?? '');
        if (!k) return;
        selectedKeysRef.current.delete(k);

        if (!restoringSelectionRef.current) emitCheckedChange();
      } catch {}
    });

    table.on('cellEditing', (cell: any) => {
      markTouched(cell);

      editingCellRef.current = cell;
      applyEditingClasses(elRef.current, cell);
      latestEventsRef.current.cellEditing?.(cell);

      watchEditEndAndCleanup({
        cell,
        getRoot: () => elRef.current,
        isDestroyed: () => destroyedRef.current,
        cleanupEditingClasses: clearEditingClasses,
      });
    });

    table.on('cellEdited', (cell: any) => {
      editingCellRef.current = null;
      clearEditingClasses(elRef.current);
      setTimeout(() => clearEditingClasses(elRef.current), 0);

      applyValidationHighlight(cell, shouldShowValidationUI);

      if (autoSelectEditedRowResolved) {
        try {
          cell?.getRow?.()?.select?.();
        } catch {}
      }

      latestEventsRef.current.cellEdited?.(cell);
    });

    table.on('cellEditCancelled', (cell: any) => {
      editingCellRef.current = null;
      clearEditingClasses(elRef.current);
      setTimeout(() => clearEditingClasses(elRef.current), 0);

      applyValidationHighlight(cell, shouldShowValidationUI);
      latestEventsRef.current.cellEditCancelled?.(cell);
    });

    table.on('rowClick', (e: any, row: any) => latestEventsRef.current.rowClick?.(e, row));
    table.on('rowMouseDown', (e: any, row: any) => latestEventsRef.current.rowMouseDown?.(e, row));

    table.on('cellMouseDown', (e: any, cell: any) => {
      try {
        (table as any).__activeCell = cell;
      } catch {}

      latestEventsRef.current.cellMouseDown?.(e, cell);

      if (!showCheck) return;

      try {
        const field = String(cell?.getField?.() ?? '');
        const row = cell?.getRow?.();
        if (!row) return;

        const target = e?.target as HTMLElement | null;
        const isCheckCell =
          field === '__tg_check__' || !!target?.closest?.('input[type="checkbox"]');

        // ??checkOnly: ???? ???, ??????"??? ???????"
        if (selectionBehaviorResolved === 'checkOnly') {
          if (!isCheckCell) {
            // ????? ??? Tabulator row ??? ??????
            try {
              e?.preventDefault?.();
              e?.stopPropagation?.();
            } catch {}
          }
          // ????Tabulator ?? ?????? ?? ?????(??!!)
          return;
        }

        // ??default: ??????? ?????? ?????return        if (selectionBehaviorResolved === 'default') return;

        // ??rowClickToggle: ?????????? ???? ?? ?????? ????
        if (selectionBehaviorResolved === 'rowClickToggle') {
          if (isCheckCell) return;

          if (row?.isSelected?.()) row?.deselect?.();
          else row?.select?.();
        }
      } catch {}
    });

    table.on('cellClick', (e: any, cell: any) => {
      latestEventsRef.current.cellClick?.(e, cell);
    });

    const setGridApi = () => {
      if (gridApiRef) {
        gridApiRef.current = {
          getSelectedKeys: () => {
            const t = tableRef.current;
            const selected = (t?.getSelectedRows?.() ?? []).filter(Boolean);
            return selected.map((r: any) => String(r?.getIndex?.() ?? '')).filter(Boolean);
          },
          getSelectedRows: () => {
            const t = tableRef.current;
            const selected = (t?.getSelectedRows?.() ?? []).filter(Boolean);
            const data = latestDataRef.current ?? [];
            return selected.map((r: any) => {
              const fromGetData = r?.getData?.();
              if (fromGetData && typeof fromGetData === 'object') return fromGetData;
              const idx = r?.getIndex?.();
              if (typeof idx === 'number' && idx >= 0 && data[idx]) return data[idx];
              return null;
            }).filter(Boolean);
          },
          deselectById: (id: string | number) => {
            const t = tableRef.current;
            if (!t?.getRows) return;
            const idStr = String(id);
            const rows = t.getRows?.() ?? [];
            for (const row of rows) {
              try {
                const d = row?.getData?.();
                if (d && String(d?.id) === idStr && row?.isSelected?.()) {
                  row.deselect?.();
                  break;
                }
              } catch {}
            }
          },
        };
      }
    };

    table.on('tableBuilt', () => {
      if (destroyedRef.current) return;
      builtRef.current = true;

      clearEditingClasses(elRef.current);
      try {
        latestEventsRef.current.tableBuilt?.(table);
      } catch (err) {
        console.warn('tableBuilt callback error:', err);
      }
      setGridApi();

      emitCheckedChange();
    });

    const blurActiveEditor = () => {
      const el = root.querySelector(
        '.tabulator-editing input, .tabulator-editing textarea, .tabulator-editing select',
      ) as HTMLElement | null;

      el?.blur?.();
      return !!el;
    };

    const isCustomDateEditorEditing = () => {
      return !!root.querySelector(
        '.tabulator-editing .tg-dt-editor, .tabulator-editing .tg-ymd-editor',
      );
    };

    const onDocDownCapture = (e: Event) => {
      if (destroyedRef.current) return;

      if (!root) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1) Tabulator ???/???? ??
      if (
        target.closest?.('.tabulator-popup') ||
        target.closest?.('.tabulator-menu') ||
        target.closest?.('.tabulator-edit-list') ||
        target.closest?.('.tabulator-edit-select')
      )
        return;

      const editingEl = root.querySelector('.tabulator-editing') as HTMLElement | null;

      // 2) ??? DOM ??? ?????? ?? (input, ?????, editor ??? ??)
      if (editingEl && editingEl.contains(target)) return;

      // 3) ??? ?? ?? ?? ?? (??????/??? ?? ???)
      const hasMark =
        !!editingEl ||
        !!root.querySelector('.tg-editing-cell') ||
        !!root.querySelector('.tg-editing-row') ||
        !!editingCellRef.current;

      if (!hasMark) return;

      if (isCustomDateEditorEditing()) {
        blurActiveEditor();
        return;
      }

      // ???? ?? ?? (blur ??????????? cancel)
      blurActiveEditor();

      setTimeout(() => {
        const stillEditing =
          !!root.querySelector('.tabulator-editing') ||
          !!root.querySelector('.tg-editing-cell') ||
          !!root.querySelector('.tg-editing-row') ||
          !!editingCellRef.current;

        if (!stillEditing) return;

        forceEndEdit(tableRef.current, editingCellRef, root);
      }, 0);
    };

    document.addEventListener('mousedown', onDocDownCapture as any, true);
    document.addEventListener('pointerdown', onDocDownCapture as any, true);

    const onKeyDownCapture = (e: KeyboardEvent) => {
      if (destroyedRef.current || e.key !== 'Tab') return;
      const gridEl = elRef.current;
      if (!gridEl?.contains(e.target as Node)) return;
      const cell = editingCellRef.current;
      if (!cell) return;
      const target = e.target as HTMLElement;
      // ?? ?????? ??? (???? ????????). listAutocomplete??Tab ?? ?????? ??? ?? ??? ??
      if (
        target.closest?.('.tg-ymd-editor') ||
        target.closest?.('.tg-dt-editor')
      )
        return;
      const editingCellEl = target.closest?.('.tabulator-editing');
      const input =
        (editingCellEl?.querySelector?.('input, textarea') as HTMLInputElement | null) ??
        (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement ? target : null);
      if (!input) return;
      e.preventDefault();
      // listAutocomplete ??? input ???? value????????? ??? cell.getValue() ???
      const isListAutocomplete = !!target.closest?.('.tg-list-autocomplete-editor');
      
      // listAutocomplete? ????? Tab? ????? ???? ??
      if (isListAutocomplete) return;
      
      const v = input.value ?? cell.getValue?.();
      
      // ?? input? ??: ymdTextDateEditor?? setValue ? ?? navigate (cancelEdit ??)
      cell.setValue?.(v);
      if (e.shiftKey) {
        (cell as any).navigatePrev?.();
      } else {
        (cell as any).navigateNext?.();
      }
    };
    const gridEl = elRef.current;
    if (gridEl) gridEl.addEventListener('keydown', onKeyDownCapture as any, true);

    return () => {
      if (gridEl) gridEl.removeEventListener('keydown', onKeyDownCapture as any, true);
      destroyedRef.current = true;
      if (gridApiRef) gridApiRef.current = null;

      try {
        document.removeEventListener('mousedown', onDocDownCapture as any, true);
      } catch {}
      try {
        document.removeEventListener('pointerdown', onDocDownCapture as any, true);
      } catch {}

      try {
        if (validateRaf) cancelAnimationFrame(validateRaf);
      } catch {}

      try {
        table.destroy();
      } finally {
        tableRef.current = null;
        editingCellRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const t = tableRef.current;
    if (!t || !builtRef.current) return;

    try {
      t.setColumns(normalizeColumns(buildCols(columns), canEdit));
      clearEditingClasses(elRef.current);
    } catch {}
  }, [columns, canEdit, showNo, showCheck]);

  /** 빈 테이블 placeholder는 초기 빌드 때만 적용되던 문제 → options.placeholder 변경 시 Tabulator에 반영 */
  useEffect(() => {
    const t = tableRef.current;
    if (!t || !builtRef.current) return;
    const ph = options?.placeholder;
    if (ph === undefined) return;
    try {
      t.setOption('placeholder', ph);
      t.rowManager?.checkPlaceholder?.();
    } catch {
      /* ignore */
    }
  }, [options?.placeholder]);

  useEffect(() => {
    const t = tableRef.current;
    if (!t || !builtRef.current) return;

    try {
      const prevSelectedKeys = (t.getSelectedRows?.() ?? [])
        .filter(Boolean)
        .map((r: any) => String(r?.getIndex?.() ?? ''))
        .filter(Boolean);

      Promise.resolve(t.replaceData(data)).finally(() => {
        clearEditingClasses(elRef.current);
        try {
          t.redraw?.(true);
        } catch {}

        requestAnimationFrame(() => {
          try {
            if (prevSelectedKeys.length === 0) {
              selectedKeysRef.current.clear();
              emitCheckedChange();
              return;
            }

            const want = new Set(prevSelectedKeys);
            const allRows = collectAllTreeRows(t);

            restoringSelectionRef.current = true;

            for (const row of allRows) {
              const k = String(row?.getIndex?.() ?? '');
              if (!k) continue;

              if (want.has(k)) {
                try {
                  row.select?.();
                } catch {}
              }
            }

            restoringSelectionRef.current = false;

            const selected = (t.getSelectedRows?.() ?? [])
              .filter(Boolean)
              .map((r: any) => String(r?.getIndex?.() ?? ''))
              .filter(Boolean);

            selectedKeysRef.current = new Set(selected);
            emitCheckedChange();
          } catch {
            restoringSelectionRef.current = false;
          }
        });
      });
    } catch {}
  }, [data]);

  return <div ref={elRef} className={className} />;
};


