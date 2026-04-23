/* eslint-disable react/no-this-in-sfc */
/* eslint-disable class-methods-use-this */
import { createRoot, Root } from 'react-dom/client';
import { Checkbox } from '@components/ui/checkbox';
import { useEffect, useRef } from 'react';
import { CellComponent, EditorInterface } from '../types/types';

/**
 * Tabulator Checkbox Editor
 * React Checkbox 컴포넌트를 사용한 인라인 편집 에디터
 */
export class CheckboxEditor implements EditorInterface {
  private cell: CellComponent;

  private value: boolean;

  private root: Root | null = null;

  private container: HTMLDivElement | null = null;

  constructor(cell: CellComponent) {
    this.cell = cell;
    const cellValue = cell.getValue();
    this.value = cellValue === 'Y' || cellValue === true || cellValue === 'true' || cellValue === 1;
  }

  getValue(): string {
    return this.value ? 'Y' : 'N';
  }

  setValue(value: string | boolean): void {
    if (typeof value === 'string') {
      this.value = value === 'Y' || value === 'true';
    } else {
      this.value = value;
    }
  }

  focus(): void {
    // Checkbox는 클릭으로 포커스됨
  }

  getElement(): HTMLElement {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.style.width = '100%';
      this.container.style.height = '100%';
      this.container.style.display = 'flex';
      this.container.style.alignItems = 'center';
      this.container.style.justifyContent = 'center';

      const CheckboxComponent = () => {
        const checkboxRef = useRef<HTMLButtonElement>(null);

        useEffect(() => {
          if (checkboxRef.current) {
            checkboxRef.current.focus();
          }
        }, []);

        return (
          <Checkbox
            ref={checkboxRef}
            checked={this.value}
            onCheckedChange={(checked) => {
              this.value = checked === true;
              this.cell.setValue(this.value ? 'Y' : 'N');
              this.cell.navigateNext();
            }}
            className="cursor-pointer"
          />
        );
      };

      this.root = createRoot(this.container);
      this.root.render(<CheckboxComponent />);
    }

    return this.container;
  }

  destroy(): void {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
    this.container = null;
  }

  cancel(): void {
    const cellValue = this.cell.getValue();
    this.value = cellValue === 'Y' || cellValue === true || cellValue === 'true' || cellValue === 1;
  }
}
