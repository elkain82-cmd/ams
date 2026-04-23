/* eslint-disable react/no-this-in-sfc */
import { createRoot, Root } from 'react-dom/client';
import { Input } from '@components/ui/input';
import { useEffect, useRef } from 'react';
import { CellComponent, EditorInterface } from '../types/types';

/**
 * Tabulator Input Editor
 * React 컴포넌트를 사용한 인라인 편집 에디터
 */
export class InputEditor implements EditorInterface {
  private cell: CellComponent;

  private value: string;

  private input: HTMLInputElement | null = null;

  private root: Root | null = null;

  private container: HTMLDivElement | null = null;

  constructor(cell: CellComponent) {
    this.cell = cell;
    this.value = cell.getValue() ?? '';
  }

  getValue(): string {
    return this.value;
  }

  setValue(value: string): void {
    this.value = value;
    if (this.input) {
      this.input.value = value;
    }
  }

  focus(): void {
    if (this.input) {
      this.input.focus();
      this.input.select();
    }
  }

  getElement(): HTMLElement {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.style.width = '100%';
      this.container.style.height = '100%';
      this.container.style.display = 'flex';
      this.container.style.alignItems = 'center';
      this.container.style.padding = '4px';

      const InputComponent = () => {
        const inputRef = useRef<HTMLInputElement>(null);

        useEffect(() => {
          if (inputRef.current) {
            this.input = inputRef.current;
            inputRef.current.focus();
            inputRef.current.select();
          }
        }, []);

        return (
          <Input
            ref={inputRef}
            value={this.value}
            onChange={(e) => {
              this.value = e.target.value;
            }}
            onBlur={() => {
              this.cell.navigateNext();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                this.cell.navigateNext();
              }
              if (e.key === 'Escape') {
                e.preventDefault();
                this.cell.cancelEdit();
              }
            }}
            className="h-8 w-full"
            style={{ margin: 0 }}
          />
        );
      };

      this.root = createRoot(this.container);
      this.root.render(<InputComponent />);
    }

    return this.container;
  }

  destroy(): void {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
    this.container = null;
    this.input = null;
  }

  cancel(): void {
    this.value = this.cell.getValue() ?? '';
  }
}
