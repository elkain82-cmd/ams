// src/components/tabulator/ui/grid-toolbar-button.tsx
import type { ReactNode } from 'react';
import { Button } from '@components/ui/button';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@components/ui/utils';

type GridToolbarButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  size?: 'sm' | 'default' | 'lg' | 'icon';
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link';
  Icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  tone?: 'default' | 'primary';
  className?: string;
};

export const GridToolbarButton = ({
  children,
  onClick,
  disabled,
  size = 'sm',
  variant = 'outline',
  Icon,
  iconPosition = 'left',
  tone = 'default',
  className,
}: GridToolbarButtonProps) => {
  const base =
    'h-7 px-2.5 text-[12px] leading-none gap-1 ' +
    'enabled:cursor-pointer disabled:cursor-not-allowed disabled:pointer-events-auto disabled:opacity-50';

  const primary = 'bg-[#7CB342] hover:bg-[#689F38] text-white border-transparent';

  const iconEl = Icon ? <Icon className="h-3 w-3" /> : null;

  return (
    <Button
      size={size}
      variant={tone === 'primary' ? 'default' : variant}
      className={cn(base, tone === 'primary' ? primary : '', className)}
      onClick={onClick}
      disabled={disabled}
    >
      {iconPosition === 'left' ? iconEl : null}
      <span>{children}</span>
      {iconPosition === 'right' ? iconEl : null}
    </Button>
  );
};
