import type { ReactNode } from 'react';
import { Button } from '@components/ui/button';
import { Check, CheckSquare, Plus, Trash2 } from 'lucide-react';

type GridToolbarProps = {
  showGridActions?: boolean;
  selectionEnabled?: boolean;
  onToggleCheckAll?: () => void;
  onSave?: () => void;
  onDelete?: () => void;
  onAdd?: () => void;
  canEdit?: boolean;
  checkedCount?: number;
  leftExtras?: ReactNode;
  rightExtras?: ReactNode;
  className?: string;
};

export const GridToolbar = ({
  showGridActions = true,
  selectionEnabled = true,
  onToggleCheckAll,
  onSave,
  onDelete,
  onAdd,
  canEdit = true,
  checkedCount = 0,
  leftExtras,
  rightExtras,
  className,
}: GridToolbarProps) => {
  const hasLeft = showGridActions || !!leftExtras;
  const hasRight = !!rightExtras;

  if (!hasLeft && !hasRight) return null;

  const disableSelectionActions = !selectionEnabled;

  const btnCls = [
    'h-7 px-2.5 text-[12px] leading-none',
    'gap-1',
    'enabled:cursor-pointer disabled:cursor-not-allowed disabled:pointer-events-auto disabled:opacity-50',
  ].join(' ');

  return (
    <div
      className={[
        'px-4 py-1 border-t border-slate-100 flex items-center justify-between flex-shrink-0',
        className ?? '',
      ].join(' ')}
    >
      <div className="flex items-center gap-2">
        {showGridActions && (
          <>
            <Button
              size="sm"
              variant="outline"
              className={btnCls}
              onClick={onToggleCheckAll}
              disabled={disableSelectionActions}
            >
              <CheckSquare className="h-3 w-3 mr-1" />
              전체 선택/해제
            </Button>

            <Button
              size="sm"
              variant="outline"
              className={btnCls}
              onClick={onSave}
              disabled={!canEdit || disableSelectionActions || checkedCount === 0}
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              저장{checkedCount > 0 ? `(${checkedCount})` : ''}
            </Button>

            <Button
              size="sm"
              variant="outline"
              className={btnCls}
              onClick={onDelete}
              disabled={!canEdit || disableSelectionActions || checkedCount === 0}
            >
              <Trash2 className="h-3.5 w-3.5 mr-1" />
              삭제
            </Button>

            <Button
              size="sm"
              variant="outline"
              className={btnCls}
              onClick={onAdd}
              disabled={!canEdit || disableSelectionActions}
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              추가
            </Button>
          </>
        )}

        {leftExtras}
      </div>

      {hasRight ? <div className="flex items-center gap-2">{rightExtras}</div> : <div />}
    </div>
  );
};
