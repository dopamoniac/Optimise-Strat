'use client';

import { cn } from '@/lib/utils';

type SkeletonVariant = 'card' | 'text' | 'image' | 'avatar';

interface CardSkeletonProps {
  variant?: SkeletonVariant;
  className?: string;
  lines?: number;
}

function ShimmerBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-sm bg-muted',
        'after:absolute after:inset-0 after:-translate-x-full',
        'after:bg-gradient-to-r after:from-transparent after:via-gold/[0.08] after:to-transparent',
        'after:animate-[shimmer_2s_ease-in-out_infinite]',
        className
      )}
    />
  );
}

export function CardSkeleton({ variant = 'card', className, lines = 3 }: CardSkeletonProps) {
  if (variant === 'avatar') {
    return (
      <div className={cn('flex items-center gap-3', className)}>
        <ShimmerBlock className="h-10 w-10 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <ShimmerBlock className="h-3.5 w-24" />
          <ShimmerBlock className="h-2.5 w-16" />
        </div>
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={cn('space-y-2.5', className)}>
        {Array.from({ length: lines }).map((_, i) => (
          <ShimmerBlock
            key={i}
            className={cn(
              'h-3',
              i === lines - 1 ? 'w-3/4' : 'w-full'
            )}
          />
        ))}
      </div>
    );
  }

  if (variant === 'image') {
    return (
      <div className={cn('overflow-hidden rounded-lg', className)}>
        <ShimmerBlock className="h-48 w-full rounded-lg" />
      </div>
    );
  }

  // Default: card variant
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-border/40 bg-card p-6 space-y-4',
        className
      )}
    >
      {/* Top accent bar */}
      <ShimmerBlock className="h-1 w-full rounded-full" />

      {/* Icon container */}
      <div className="flex items-center gap-3">
        <ShimmerBlock className="h-10 w-10 rounded-lg flex-shrink-0" />
        <ShimmerBlock className="h-5 w-32" />
      </div>

      {/* Title */}
      <ShimmerBlock className="h-5 w-3/4" />

      {/* Description lines */}
      <div className="space-y-2 pt-1">
        <ShimmerBlock className="h-3 w-full" />
        <ShimmerBlock className="h-3 w-5/6" />
        <ShimmerBlock className="h-3 w-2/3" />
      </div>

      {/* Bottom CTA */}
      <div className="flex justify-end pt-2">
        <ShimmerBlock className="h-8 w-28 rounded-sm" />
      </div>
    </div>
  );
}
