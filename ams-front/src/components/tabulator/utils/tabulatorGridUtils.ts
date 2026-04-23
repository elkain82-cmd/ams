// src/components/tabulator/utils/tabulatorGridUtils.ts
import type { ColumnDefinition } from 'tabulator-tables';
import type { TgColumnDefinition } from '@components/tabulator/types/types';
import { buildCheckColumn, buildNoColumn } from '@components/tabulator/columns/commonColumns';
import { requiredTrim } from '@components/tabulator/utils/validation/validators';

export const getRowKeyAndField = (cell: any) => {
  try {
    const d = (cell?.getRow?.()?.getData?.() ?? {}) as any;
    const rowKey = String(d.__rowKey ?? '');
    const field = String(cell?.getField?.() ?? '');
    return { rowKey, field, rowData: d };
  } catch {
    return { rowKey: '', field: '', rowData: {} as any };
  }
};

const addCssClass = (col: any, cls: string) => {
  const cur = String(col?.cssClass ?? '').trim();
  if (!cur) {
    col.cssClass = cls;
    return;
  }

  const parts = cur.split(/\s+/);
  if (parts.includes(cls)) return;

  col.cssClass = `${cur} ${cls}`;
};

export const normalizeColumns = (
  cols: TgColumnDefinition[],
  canEdit: boolean,
): ColumnDefinition[] =>
  cols.map((c) => {
    const col: any = { ...c };

    if (col.hozAlign == null) col.hozAlign = 'center';

    const required = !!col.required;
    delete col.required;

    if (required && typeof col.title === 'string' && !String(col.title).includes('tg-req')) {
      col.title = `<span class="tg-req">*</span>${col.title}`;
    }

    if (required && col.validator == null) {
      col.validator = requiredTrim as any;
    }

    // ✅ 여기 추가: editor가 list면 콤보 클래스 자동 부여
    if (col.editor === 'list') {
      addCssClass(col, 'tg-cell-combo');
    }

    if (!canEdit) col.editable = false;

    return col as ColumnDefinition;
  });

export const buildFinalColumns = (
  userCols: TgColumnDefinition[],
  showCheck: boolean,
  showNo: boolean,
) => {
  const cols: TgColumnDefinition[] = [];

  const hasNo = userCols.some((c) => String((c as any).field) === '__tg_no__');
  const hasCheck = userCols.some((c) => String((c as any).field) === '__tg_check__');

  if (showCheck && !hasCheck) cols.push(buildCheckColumn({ stopPropagation: true }));
  if (showNo && !hasNo) cols.push(buildNoColumn({ stopPropagation: true }));

  cols.push(...userCols);
  return cols;
};

const editingState = new WeakMap<
  HTMLElement,
  { rowEl: HTMLElement | null; cellEl: HTMLElement | null }
>();

export const clearEditingClasses = (root: HTMLElement | null) => {
  if (!root) return;

  const st = editingState.get(root);
  if (st?.rowEl) st.rowEl.classList.remove('tg-editing-row');
  if (st?.cellEl) st.cellEl.classList.remove('tg-editing-cell');

  editingState.set(root, { rowEl: null, cellEl: null });
};

export const applyEditingClasses = (root: HTMLElement | null, cell: any) => {
  if (!root) return;

  try {
    const cellEl = (cell?.getElement?.() ?? null) as HTMLElement | null;
    const rowEl = (cell?.getRow?.()?.getElement?.() ?? null) as HTMLElement | null;

    const st = editingState.get(root) ?? { rowEl: null, cellEl: null };

    // 같은 대상이면 아무것도 안 함(불필요한 토글 제거)
    if (st.rowEl === rowEl && st.cellEl === cellEl) return;

    if (st.rowEl && st.rowEl !== rowEl) st.rowEl.classList.remove('tg-editing-row');
    if (st.cellEl && st.cellEl !== cellEl) st.cellEl.classList.remove('tg-editing-cell');

    rowEl?.classList.add('tg-editing-row');
    cellEl?.classList.add('tg-editing-cell');

    editingState.set(root, { rowEl, cellEl });
  } catch {}
};

export const forceEndEdit = (
  table: any,
  editingCellRef: { current: any },
  root: HTMLElement | null,
) => {
  // 편집 중인 셀이 있는지 먼저 확인
  const hasEditingCell = !!root?.querySelector('.tabulator-editing');
  
  if (hasEditingCell) {
    try {
      table?.cancelEdit?.();
    } catch {}
    try {
      table?.modules?.edit?.cancelEdit?.();
    } catch {}
    try {
      table?.modules?.edit?.clearEditor?.();
    } catch {}
  }
  
  // editingCellRef가 유효하고 실제 편집 중인 경우에만 cancelEdit 호출
  if (editingCellRef.current) {
    try {
      const cellEl = editingCellRef.current?.getElement?.();
      if (cellEl?.classList?.contains('tabulator-editing')) {
        editingCellRef.current?.cancelEdit?.();
      }
    } catch {}
  }

  editingCellRef.current = null;

  clearEditingClasses(root);
  setTimeout(() => clearEditingClasses(root), 0);
};

export const applyValidationHighlight = (
  cell: any,
  shouldShowValidationUI: (cell: any) => boolean,
) => {
  const toggle = (isValid: boolean) => {
    try {
      const el = cell?.getElement?.() as HTMLElement | null;
      if (!el?.classList) return;
      el.classList.toggle('tabulator-validation-fail', !isValid);
    } catch {}
  };

  if (!shouldShowValidationUI(cell)) {
    try {
      const el = cell?.getElement?.() as HTMLElement | null;
      el?.classList?.remove?.('tabulator-validation-fail');
    } catch {}
    return;
  }

  requestAnimationFrame(() => {
    try {
      const res = cell?.validate?.();
      if (res?.then) {
        res.then((r: any) => toggle(r === true)).catch(() => toggle(false));
        return;
      }
      toggle(res === true);
    } catch {
      toggle(false);
    }
  });
};

type WatchArgs = {
  cell: any;
  getRoot: () => HTMLElement | null;
  isDestroyed: () => boolean;
  cleanupEditingClasses: (root: HTMLElement | null) => void;
  timeoutMs?: number;
};

export const watchEditEndAndCleanup = ({
  cell,
  getRoot,
  isDestroyed,
  cleanupEditingClasses,
  timeoutMs = 5000,
}: WatchArgs) => {
  const root = getRoot();
  const cellEl = cell?.getElement?.() as HTMLElement | null;
  if (!root || !cellEl) return;

  const startedAt = performance.now();

  const tick = () => {
    if (isDestroyed()) return;

    // Tabulator가 editing을 끝내면 tabulator-editing이 빠짐
    const isTabulatorEditing = cellEl.classList.contains('tabulator-editing');
    if (!isTabulatorEditing) {
      cleanupEditingClasses(root);
      setTimeout(() => cleanupEditingClasses(root), 0);
      return;
    }

    if (performance.now() - startedAt > timeoutMs) return;
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

export const pruneTreeChildrenByLeaf = <T extends Record<string, any>>(
  nodes: T[],
  isLeaf: (n: T) => boolean,
  childKey: string = '_children',
): T[] =>
  (nodes ?? []).map((n) => {
    const rawKids = n?.[childKey];
    const kids = Array.isArray(rawKids) ? pruneTreeChildrenByLeaf(rawKids, isLeaf, childKey) : [];

    // ✅ leaf면 childKey 자체를 제거(빈 배열도 제거)
    if (isLeaf(n)) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [childKey]: drop, children: drop2, ...rest } = n as any;
      return { ...rest } as T;
    }

    return { ...(n as any), [childKey]: kids } as T;
  });

type TreeIconArgs = {
  row: any;
  field: string;
  enabled: boolean;
  iconHtml: string;
  iconClass?: string;
  rowClassWhenEnabled?: string;
};

export const upsertTreeIconNextToToggle = ({
  row,
  field,
  enabled,
  iconHtml,
  iconClass = 'tg-tree-icon',
  rowClassWhenEnabled = 'tg-leaf-row',
}: TreeIconArgs) => {
  try {
    const rowEl = row?.getElement?.() as HTMLElement | null;
    if (!rowEl) return;

    rowEl.classList.toggle(rowClassWhenEnabled, !!enabled);

    const cell = row?.getCell?.(field);
    const cellEl = cell?.getElement?.() as HTMLElement | null;
    if (!cellEl) return;

    // 중복 제거
    cellEl.querySelectorAll(`.${iconClass}`)?.forEach((x) => x.remove());
    if (!enabled) return;

    const icon = document.createElement('span');
    icon.className = iconClass;
    icon.innerHTML = iconHtml;

    // 1) 브랜치 뒤
    const branch = cellEl.querySelector('.tabulator-data-tree-branch');
    if (branch?.parentNode) {
      branch.parentNode.insertBefore(icon, branch.nextSibling);
      return;
    }

    // 2) 토글 뒤
    const ctrl = cellEl.querySelector('.tabulator-data-tree-control, .tg-tree-toggle');
    if (ctrl?.parentNode) {
      ctrl.parentNode.insertBefore(icon, ctrl.nextSibling);
      return;
    }

    // 3) fallback
    cellEl.prepend(icon);
  } catch {}
};

type InjectTreeIndentArgs = {
  field: string;
  indentPx?: number;
  basePx?: number;
  maxLevel?: number;
};

export const injectTreeBranchIndentStyles = ({
  field,
  indentPx = 24,
  basePx = 0,
  maxLevel = 12,
}: InjectTreeIndentArgs) => {
  try {
    const styleId = `tg-tree-branch-indent-${field}`;
    const old = document.getElementById(styleId);
    if (old) old.remove();

    const style = document.createElement('style');
    style.id = styleId;

    style.textContent = Array.from({ length: maxLevel + 1 })
      .map(
        (_, level) => `
.tabulator-row.tabulator-tree-level-${level} .tabulator-cell[tabulator-field="${field}"] .tabulator-data-tree-branch{
  margin-left: calc(${basePx}px + ${indentPx}px * ${level}) !important;
}
`,
      )
      .join('\n');

    document.head.appendChild(style);
  } catch {}
};

type InjectTreeActionBtnArgs = {
  field: string;
  rightPx?: number;
  padRightPx?: number;
};

export const injectTreeActionButtonStyles = ({
  field,
  rightPx = 6,
  padRightPx = 56,
}: InjectTreeActionBtnArgs) => {
  try {
    const styleId = `tg-tree-action-btn-${field}`;
    document.getElementById(styleId)?.remove();

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
/* posNm 셀에 버튼 자리 확보 */
.tabulator-cell[tabulator-field="${field}"].tg-tree-action-cell{
  position: relative !important;
  padding-right: ${padRightPx}px !important;
}

/* 버튼은 오른쪽 고정 */
.tabulator-cell[tabulator-field="${field}"].tg-tree-action-cell .tg-tree-add-btn{
  position: absolute;
  right: ${rightPx}px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

/* 편집 중에는 버튼 숨김 (input/editor 겹침 방지) */
.tabulator-cell[tabulator-field="${field}"].tabulator-editing .tg-tree-add-btn{
  display:none !important;
}
`;
    document.head.appendChild(style);
  } catch {}
};

type TreeAddBtnArgs = {
  row: any;
  field: string;
  enabled: boolean;
  text?: string;
  onClick: () => void;
};

export const upsertTreeAddButtonRight = ({
  row,
  field,
  enabled,
  text = '추가',
  onClick,
}: TreeAddBtnArgs) => {
  try {
    const cell = row?.getCell?.(field);
    const cellEl = cell?.getElement?.() as HTMLElement | null;
    if (!cellEl) return;

    // 기존 버튼 제거
    cellEl.querySelectorAll('.tg-tree-add-btn').forEach((x) => x.remove());
    cellEl.classList.toggle('tg-tree-action-cell', !!enabled);

    if (!enabled) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className =
      'tg-tree-add-btn cursor-pointer inline-flex items-center justify-center h-5 px-2 rounded ' +
      'border border-slate-200 bg-white text-[11px] leading-none text-slate-700 ' +
      'transition duration-150 ' +
      'hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 hover:shadow-sm ' +
      'active:bg-slate-100 active:shadow-none ' +
      'focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-1';
    btn.textContent = text;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick();
    });

    cellEl.appendChild(btn);
  } catch {}
};

export const walkTree = <T extends Record<string, any>>(
  nodes: T[],
  getKey: (n: T) => string,
  getChildren: (n: T) => T[],
  visit: (n: T, path: string[]) => boolean | void, // true면 stop
) => {
  const dfs = (arr: T[], path: string[]): boolean => {
    for (const n of arr ?? []) {
      const key = getKey(n);
      const nextPath = key ? [...path, key] : path;

      if (visit(n, nextPath) === true) return true;

      const kids = getChildren(n);
      if (kids?.length && dfs(kids, nextPath)) return true;
    }
    return false;
  };

  dfs(nodes ?? [], []);
};

// Tree에서 key들 제거 (부모가 제거되면 하위도 같이 제거됨)
export const removeTreeNodesByKeys = (nodes: any[], keySet: Set<any>): any[] => {
  return (nodes ?? [])
    .filter((n) => !keySet.has(String(n.__rowKey ?? '')))
    .map((n) => ({
      ...n,
      _children: n._children?.length ? removeTreeNodesByKeys(n._children, keySet) : [],
    }));
};

export const DEVICE_ICON_HTML = `
<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
  <line x1="12" y1="18" x2="12" y2="18"></line>
</svg>
`;
