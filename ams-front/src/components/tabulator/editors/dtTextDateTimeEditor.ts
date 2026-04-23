// @components/tabulator/editors/dtTextDateTimeEditor.ts
import type { Editor } from 'tabulator-tables';
import { dtProgress, dtFinal } from '@components/tabulator/utils/validation/validators';

type DtEditorParams = {
  emptyToNull?: boolean;
  onPickerOpen?: () => void;
  onPickerClose?: () => void;
};

export const dtTextDateTimeEditor: Editor = (
  cell: any,
  onRendered,
  success,
  cancel,
  editorParams: DtEditorParams = {},
) => {
  const prev = String(cell.getValue?.() ?? '').trim();

  const wrap = document.createElement('div');
  wrap.className = 'tg-dt-editor';

  const text = document.createElement('input');
  text.className = 'tg-dt-input';
  text.type = 'text';
  text.inputMode = 'numeric';
  text.placeholder = 'YYYY-MM-DD HH:mm:ss';

  text.value = dtProgress(prev);

  const calBox = document.createElement('div');
  calBox.className = 'tg-dt-calbox';

  const btn = document.createElement('button');
  btn.className = 'tg-dt-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', '일시 선택');
  btn.textContent = '📅';

  // ✅ 네이티브 datetime-local은 "값 선택용"으로만 쓰고 화면에서 완전히 숨김
  const dt = document.createElement('input');
  dt.className = 'tg-dt-local';
  dt.type = 'datetime-local';
  dt.step = '1';
  dt.setAttribute('tabindex', '-1');
  dt.style.position = 'fixed';
  dt.style.left = '-99999px';
  dt.style.top = '-99999px';
  dt.style.width = '1px';
  dt.style.height = '1px';
  dt.style.opacity = '0';
  dt.style.pointerEvents = 'none';

  // ✅ prev가 완성 포맷이면 dt에도 세팅(피커 열 때 초기값)
  const fPrev = dtFinal(prev);
  if (fPrev) dt.value = fPrev.replace(' ', 'T');

  const outEmpty = () => (editorParams.emptyToNull ? null : '');

  // ✅ 핵심: "완성 포맷 아니면 저장(커밋)하지 않는다"
  const commit = () => {
    editorParams.onPickerClose?.();

    const raw = String(text.value ?? '').trim();
    if (!raw) return success(outEmpty());

    const f = dtFinal(raw);
    if (!f) {
      // 202601 같은 중간 입력이 blur로 저장되는거 방지
      cancel(prev || null);
      return;
    }
    success(f);
  };

  wrap.addEventListener('mousedown', (e) => {
    e.stopPropagation(); // range selection 시작 방지
  });

  text.addEventListener('input', () => {
    const next = dtProgress(text.value);
    text.value = next;

    // ✅ 완성되면 dt에도 동기화(피커 초기값 유지)
    const f = dtFinal(next);
    if (f) dt.value = f.replace(' ', 'T');
  });

  text.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commit();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      cancel(prev || null);
    }
  });

  text.addEventListener('blur', () => {
    setTimeout(() => {
      const ae = document.activeElement;
      if (ae && wrap.contains(ae)) return;
      commit();
    }, 0);
  });

  // ✅ 피커에서 선택된 값은 무조건 24시 기반 ISO로 오고, 우리는 "YYYY-MM-DD HH:mm:ss"로 변환해서 저장
  dt.addEventListener('change', () => {
    editorParams.onPickerClose?.();

    const v = String(dt.value ?? '').trim(); // YYYY-MM-DDTHH:mm(:ss)
    if (!v) return success(outEmpty());

    const f = dtFinal(v); // -> YYYY-MM-DD HH:mm:ss (초 없으면 00)
    if (!f) return success(outEmpty());

    text.value = f;
    success(f);
  });

  btn.addEventListener('mousedown', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });

  btn.addEventListener('click', () => {
    try {
      editorParams.onPickerOpen?.();

      const prevStyle = {
        position: dt.style.position,
        left: dt.style.left,
        top: dt.style.top,
        width: dt.style.width,
        height: dt.style.height,
        opacity: dt.style.opacity,
        pointerEvents: dt.style.pointerEvents,
        zIndex: dt.style.zIndex,
      };

      dt.style.position = 'absolute';
      dt.style.left = '0px';
      dt.style.top = '23px';
      dt.style.width = '1px';
      dt.style.height = '1px';
      dt.style.opacity = '0.01'; // ✅ 0 금지
      dt.style.pointerEvents = 'auto';
      dt.style.zIndex = '2147483647';

      dt.focus({ preventScroll: true } as any);
      (dt as any).showPicker?.();
      dt.click();

      setTimeout(() => Object.assign(dt.style, prevStyle), 0);
    } catch (err) {
      console.log('[DT] open picker error', err);
    }
  });

  calBox.appendChild(btn);
  calBox.appendChild(dt);

  wrap.appendChild(text);
  wrap.appendChild(calBox);

  onRendered(() => {
    text.focus();
    text.select();
  });

  return wrap;
};
