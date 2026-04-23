import { createRoot } from 'react-dom/client';
import { Checkbox } from '@components/ui/checkbox';
import { CellComponent } from '../types/types';

/**
 * 체크박스 포맷터
 */
export const checkboxFormatter = (
  cell: CellComponent,
  onChange?: (checked: boolean, rowData: any) => void,
): HTMLElement => {
  const container = document.createElement('div');
  container.style.width = '100%';
  container.style.height = '100%';
  container.style.display = 'flex';
  container.style.alignItems = 'center';
  container.style.justifyContent = 'center';

  const value = cell.getValue();
  const checked = value === 'Y' || value === true || value === 'true' || value === 1;
  const rowData = cell.getRow().getData();

  const CheckboxComponent = () => {
    return (
      <Checkbox
        checked={checked}
        onCheckedChange={(newChecked) => {
          const newValue = newChecked === true ? 'Y' : 'N';
          cell.setValue(newValue);
          if (onChange) {
            onChange(newChecked === true, rowData);
          }
        }}
        className="cursor-pointer"
      />
    );
  };

  const root = createRoot(container);
  root.render(<CheckboxComponent />);

  cell.getElement().addEventListener('tabulator-cell-destroy', () => {
    root.unmount();
  });

  return container;
};
