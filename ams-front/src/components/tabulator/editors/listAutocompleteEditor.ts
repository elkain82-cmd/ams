/**
 * list + autocomplete 에디터: 입력 필터, Enter로 선택 확정, ↑/↓로 목록 이동.
 * Tabulator 기본 list 에디터는 드롭다운 내부에서 Enter/화살표를 그리드로 넘겨서 동작하지 않으므로 커스텀 구현.
 */
import type { Editor } from 'tabulator-tables';

export type ListAutocompleteParams = {
  /** 키: 저장값(userId), 값: 표시 라벨(userNm) */
  values?: Record<string, string>;
  allowEmpty?: boolean;
  /** true면 입력 없을 때도 목록 표시 */
  listOnEmpty?: boolean;
};

const MAX_LIST_HEIGHT = 240;
const MAX_LIST_ITEMS = 200;

export const listAutocompleteEditor: Editor = (
  cell: any,
  onRendered,
  success,
  cancel,
  editorParams?: ListAutocompleteParams
) => {
  const params = editorParams ?? {};
  const values = params.values ?? {};
  const allowEmpty = params.allowEmpty !== false;
  const listOnEmpty = params.listOnEmpty === true;

  const entries: [string, string][] = Object.entries(values);
  let highlightIndex = 0;
  let filtered: [string, string][] = [];
  let listOpen = false;
  let inputTimer: number | undefined;

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;height:100%;display:flex;align-items:center;padding:0 2px;';
  wrap.className = 'tg-list-autocomplete-editor';

  const input = document.createElement('input');
  input.type = 'text';
  input.autocomplete = 'off';
  input.style.cssText = 'width:100%;height:100%;border:none;outline:none;padding:2px 6px;';
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-expanded', 'false');

  const listEl = document.createElement('div');
  listEl.className = 'tabulator-edit-list';
  listEl.style.cssText =
    'position:absolute;left:0;right:0;top:100%;z-index:1000;background:var(--tg-list-bg, #fff);border:1px solid #ccc;border-radius:4px;max-height:' +
    MAX_LIST_HEIGHT +
    'px;overflow-y:auto;box-shadow:0 4px 12px rgba(0,0,0,0.15);display:none;';
  listEl.setAttribute('role', 'listbox');

  const currentValue = cell.getValue?.() ?? '';
  const currentLabel = currentValue ? values[currentValue] ?? '' : '';
  input.value = currentLabel;
  input.placeholder = '검색...';

  function getFiltered(): [string, string][] {
    const q = input.value.trim().toLowerCase();
    if (!q) return listOnEmpty ? entries : [];
    return entries.filter(([, label]) => label.toLowerCase().includes(q));
  }

  function openList() {
    filtered = getFiltered().slice(0, MAX_LIST_ITEMS);
    listOpen = filtered.length > 0;
    listEl.style.display = listOpen ? 'block' : 'none';
    input.setAttribute('aria-expanded', String(listOpen));
    highlightIndex = 0;
    renderList();
    if (listOpen && listEl.children[highlightIndex]) {
      (listEl.children[highlightIndex] as HTMLElement).scrollIntoView({ block: 'nearest' });
    }
  }

  function closeList() {
    listOpen = false;
    listEl.style.display = 'none';
    input.setAttribute('aria-expanded', 'false');
  }

  function renderList() {
    listEl.innerHTML = '';
    filtered.forEach(([userId, label], i) => {
      const item = document.createElement('div');
      item.setAttribute('role', 'option');
      item.setAttribute('data-value', userId);
      item.style.cssText =
        'padding:6px 10px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' +
        (i === highlightIndex ? 'background:var(--tg-list-highlight, #e0f2fe);' : '');
      item.textContent = label;
      item.addEventListener('mousedown', (e) => {
        e.preventDefault();
        selectValue(userId);
      });
      listEl.appendChild(item);
    });
  }

  function selectValue(userId: string) {
    const label = values[userId] ?? '';
    input.value = label;
    closeList();
    (params as any).afterSetValue?.(userId, cell);
    success(userId);
  }

  /** Tab 이동 시 저장할 값만 계산 (success 호출 후 navigate 시 cellEdited가 떨어지도록 success 사용) */
  function getValueToSave(): string {
    if (listOpen && filtered.length > 0) return filtered[highlightIndex][0];
    const raw = input.value.trim();
    if (!raw) return allowEmpty ? '' : (cell.getValue?.() ?? '');
    const match = entries.find(([, label]) => label === raw || label.toLowerCase() === raw.toLowerCase());
    return match ? match[0] : (allowEmpty ? '' : (cell.getValue?.() ?? ''));
  }

  function commit() {
    const valueToSave = getValueToSave();
    closeList();
    (params as any).afterSetValue?.(valueToSave, cell);
    success(valueToSave);
  }

  wrap.appendChild(input);
  wrap.appendChild(listEl);

  wrap.addEventListener('mousedown', (e) => e.stopPropagation());

  input.addEventListener('input', () => {
    if (inputTimer) window.clearTimeout(inputTimer);
    inputTimer = window.setTimeout(() => {
      openList();
    }, 120);
  });

  input.addEventListener('focus', () => {
    openList();
  });

  input.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      closeList();
      const valueToSave = getValueToSave();
      success(valueToSave);
      (params as any).afterSetValue?.(valueToSave, cell);
      if (e.shiftKey) (cell as any).navigatePrev?.();
      else (cell as any).navigateNext?.();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (listOpen && filtered.length > 0) {
        selectValue(filtered[highlightIndex][0]);
      } else {
        commit();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      closeList();
      cancel(undefined);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!listOpen) {
        openList();
      }
      if (filtered.length > 0) {
        highlightIndex = Math.min(highlightIndex + 1, filtered.length - 1);
        renderList();
        const el = listEl.children[highlightIndex] as HTMLElement;
        if (el) el.scrollIntoView({ block: 'nearest' });
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!listOpen) {
        openList();
      }
      if (filtered.length > 0) {
        highlightIndex = Math.max(highlightIndex - 1, 0);
        renderList();
        const el = listEl.children[highlightIndex] as HTMLElement;
        if (el) el.scrollIntoView({ block: 'nearest' });
      }
      return;
    }
  });

  input.addEventListener('blur', () => {
    setTimeout(() => {
      const ae = document.activeElement;
      if (ae && wrap.contains(ae)) return;
      if (listOpen) commit();
      else closeList();
    }, 150);
  });

  onRendered(() => {
    input.focus();
    input.select();
  });

  return wrap;
};
