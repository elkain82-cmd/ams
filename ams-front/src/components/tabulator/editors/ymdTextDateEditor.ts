import type { Editor } from 'tabulator-tables';
import { ymdProgress } from '@components/tabulator/utils/tabulatorValidate';

type YmdEditorParams = { emptyToNull?: boolean };

export const ymdTextDateEditor: Editor = (
  cell: any,
  onRendered,
  success,
  cancel,
  editorParams: YmdEditorParams = {},
) => {
  const wrap = document.createElement('div');
  wrap.className = 'tg-ymd-editor';

  const text = document.createElement('input');
  text.className = 'tg-ymd-input';
  text.type = 'text';
  text.inputMode = 'numeric';
  text.placeholder = 'YYYY-MM-DD';

  const cur = String(cell.getValue?.() ?? '').trim();
  text.value = ymdProgress(cur);

  const calBox = document.createElement('div');
  calBox.className = 'tg-ymd-calbox';

  const btn = document.createElement('button');
  btn.className = 'tg-ymd-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', '날짜 선택');
  btn.textContent = '📅';

  const date = document.createElement('input');
  date.className = 'tg-ymd-date';
  date.type = 'date';

  if (/^\d{4}-\d{2}-\d{2}$/.test(text.value)) date.value = text.value;

  const outEmpty = () => (editorParams.emptyToNull ? null : '');

  const commit = () => {
    const v = String(text.value ?? '').trim();
    success(v || outEmpty());
  };

  wrap.addEventListener('mousedown', (e) => {
    e.stopPropagation();
  });

  text.addEventListener('input', () => {
    const next = ymdProgress(text.value);
    text.value = next;
    if (/^\d{4}-\d{2}-\d{2}$/.test(next)) date.value = next;
  });

  text.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commit();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const v = String(text.value ?? '').trim();
      cell.setValue(v || outEmpty());
      if (e.shiftKey) (cell as any).navigatePrev?.();
      else (cell as any).navigateNext?.();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      cancel(cell.getValue?.() ?? null);
    }
  });

  text.addEventListener('blur', () => {
    setTimeout(() => {
      const ae = document.activeElement;
      if (ae && wrap.contains(ae)) return;
      commit();
    }, 0);
  });

  date.addEventListener('change', () => {
    const v = String(date.value ?? '').trim();
    text.value = v;
    success(v || outEmpty());
  });

  btn.addEventListener('mousedown', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
  btn.addEventListener('click', () => {
    try {
      (date as any).showPicker?.();
    } catch {}
    try {
      date.focus();
      date.click();
    } catch {}
  });

  calBox.appendChild(btn);
  calBox.appendChild(date);

  wrap.appendChild(text);
  wrap.appendChild(calBox);

  onRendered(() => {
    text.focus();
    text.select();
  });

  return wrap;
};
