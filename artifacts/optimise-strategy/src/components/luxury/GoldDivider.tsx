import { cn } from '@/lib/utils';

interface GoldDividerProps {
  className?: string;
  variant?: 'default' | 'long' | 'short';
}

export function GoldDivider({ className, variant = 'default' }: GoldDividerProps) {
  const widths = {
    default: 'w-24',
    long: 'w-48',
    short: 'w-12',
  };

  return (
    <div
      className={cn('flex justify-center', className)}
      role="separator"
    >
      <div
        className={cn(
          'h-px',
          widths[variant],
          'bg-gradient-to-r from-transparent via-gold to-transparent'
        )}
      />
    </div>
  );
}
