import { createRoot } from 'react-dom/client';
import { Button } from '@components/ui/button';
import { Edit, Trash2, Check, X, Eye, Plus } from 'lucide-react';
import { CellComponent } from '../types/types';

export interface ActionButtonConfig {
  icon?: 'edit' | 'delete' | 'check' | 'cancel' | 'view' | 'add';
  label?: string;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  onClick: (cell: CellComponent, row: any) => void;
  className?: string;
}

/**
 * 액션 버튼 렌더러
 */
export const actionButtonRenderer = (
  cell: CellComponent,
  configs: ActionButtonConfig[],
): HTMLElement => {
  const container = document.createElement('div');
  container.style.display = 'flex';
  container.style.gap = '4px';
  container.style.justifyContent = 'center';
  container.style.alignItems = 'center';

  const row = cell.getRow().getData();

  const ActionButtons = () => {
    return (
      <>
        {configs.map((config, index) => {
          const iconMap = {
            edit: Edit,
            delete: Trash2,
            check: Check,
            cancel: X,
            view: Eye,
            add: Plus,
          };

          const Icon = config.icon ? iconMap[config.icon] : undefined;
          const buttonClass = config.label
            ? `h-7 px-2 cursor-pointer ${config.className || ''}`
            : `h-7 w-7 p-0 cursor-pointer ${config.className || ''}`;

          return (
            <Button
              key={index}
              variant={config.variant || 'ghost'}
              size={config.size || 'sm'}
              className={buttonClass}
              onClick={(e) => {
                e.stopPropagation();
                config.onClick(cell, row);
              }}
            >
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {config.label && <span className="ml-1 text-xs">{config.label}</span>}
            </Button>
          );
        })}
      </>
    );
  };

  const root = createRoot(container);
  root.render(<ActionButtons />);

  cell.getElement().addEventListener('tabulator-cell-destroy', () => {
    root.unmount();
  });

  return container;
};
