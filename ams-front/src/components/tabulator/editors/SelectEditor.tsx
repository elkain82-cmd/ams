/* eslint-disable react/no-this-in-sfc */
/* eslint-disable class-methods-use-this */
import { createRoot, Root } from 'react-dom/client';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@components/ui/select';
import { useEffect, useRef } from 'react';
import { CellComponent, EditorInterface } from '../types/types';

export interface SelectOption {
  value: string;
  label: string;
}

/**
 * Tabulator Select Editor
 * React Select 컴포넌트를 사용한 인라인 편집 에디터
 */
export class SelectEditor implements EditorInterface {
  private cell: CellComponent;

  private value: string;

  private options: SelectOption[];

  private root: Root | null = null;

  private container: HTMLDivElement | null = null;

  constructor(cell: CellComponent, options: SelectOption[]) {
    this.cell = cell;
    this.value = cell.getValue() ?? '';
    this.options = options;
  }

  getValue(): string {
    return this.value;
  }

  setValue(value: string): void {
    this.value = value;
  }

  focus(): void {
    // Select는 자동으로 포커스됨
  }

  getElement(): HTMLElement {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.style.width = '100%';
      this.container.style.height = '100%';
      this.container.style.display = 'flex';
      this.container.style.alignItems = 'center';
      this.container.style.padding = '4px';

      const SelectComponent = () => {
        const selectRef = useRef<HTMLButtonElement>(null);

        useEffect(() => {
          if (selectRef.current) {
            selectRef.current.click();
          }
        }, []);

        return (
          <Select
            value={this.value}
            onValueChange={(value) => {
              this.value = value;
              this.cell.setValue(value);
              this.cell.navigateNext();
            }}
          >
            <SelectTrigger ref={selectRef} className="h-8 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {this.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      };

      this.root = createRoot(this.container);
      this.root.render(<SelectComponent />);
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
    this.value = this.cell.getValue() ?? '';
  }
}
