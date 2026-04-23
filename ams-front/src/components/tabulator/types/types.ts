// src/components/tabulator/types/types.ts
import type { ColumnDefinition, Editor, Validator } from 'tabulator-tables';

// ✅ Editor 타입 re-export (CheckboxEditor, InputEditor, SelectEditor 등에서 사용)
export type { Editor };

export type TgColumnDefinition = Omit<ColumnDefinition, 'editor' | 'editorParams' | 'validator'> & {
  required?: boolean;
  editor?: Editor | string;
  editorParams?: any;
  validator?: Validator | ((cell: any, value: any) => boolean | string | true);
};

export type AnyCell = any;

export type BadNode = { path: string[]; field: 'posNm' | 'gubun'; message: string };

// Cell 컴포넌트 인터페이스
export interface CellComponent {
  getValue: () => any;
  setValue: (value: any) => void;
  getRow: () => any;
  getField: () => string;
  getElement: () => HTMLElement;
  navigateNext: () => void;
  cancelEdit: () => void;
  getColumn: () => any;
  validate: () => boolean | Promise<boolean>;
  edit: () => void;
}

// 에디터 인터페이스 (기존 유지)
export interface EditorInterface {
  getValue: () => any;
  setValue: (value: any) => void;
  focus: () => void;
  getElement: () => HTMLElement;
  destroy: () => void;
  cancel: () => void;
}
