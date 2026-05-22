'use client';

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

const getInitial = (direction: RevealOnScrollProps['direction']) => {
  switch (direction) {
    case 'up':
      return { opacity: 0, y: 30 };
    case 'down':
      return { opacity: 0, y: -30 };
    case 'left':
      return { opacity: 0, x: -30 };
    case 'right':
      return { opacity: 0, x: 30 };
    default:
      return { opacity: 0, y: 30 };
  }
};

const getAnimate = (direction: RevealOnScrollProps['direction']) => {
  switch (direction) {
    case 'up':
    case 'down':
      return { opacity: 1, y: 0 };
    case 'left':
    case 'right':
      return { opacity: 1, x: 0 };
    default:
      return { opacity: 1, y: 0 };
  }
};

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  direction = 'up',
}: RevealOnScrollProps) {
  const { ref, isVisible } = useReveal(0.1);
  const isHorizontal = direction === 'left' || direction === 'right';

  return (
    <div ref={ref} style={isHorizontal ? { overflow: 'hidden' } : undefined}>
      <motion.div
        className={cn(className)}
        initial={getInitial(direction)}
        animate={isVisible ? getAnimate(direction) : getInitial(direction)}
        transition={{
          duration: 0.6,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
