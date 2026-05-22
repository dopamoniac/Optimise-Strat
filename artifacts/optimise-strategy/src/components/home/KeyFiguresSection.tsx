'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { staggerContainer, fadeUp, useCounter, KEY_FIGURES, formatNumber } from './sections';
import { cn } from '@/lib/utils';

export default function KeyFiguresSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <section className="relative overflow-hidden bg-gradient-dark noise-dark py-20 md:py-28">
      {/* Subtle gold decorative circle in background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[200px] w-[200px] rounded-full border border-gold/[0.07] md:h-[400px] md:w-[400px]" />
        <div className="absolute left-1/2 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.05] md:h-[260px] md:w-[260px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0"
        >
          {KEY_FIGURES.map((fig, i) => (
            <KeyFigureItem key={fig.label} fig={fig} index={i} isInView={isInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function KeyFigureItem({
  fig,
  index,
  isInView,
}: {
  fig: (typeof KEY_FIGURES)[0];
  index: number;
  isInView: boolean;
}) {
  const displayedValue = useCounter(fig.value, 2, isInView);
  const isComplete = displayedValue === fig.value;

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="relative flex flex-col items-center justify-center px-4 py-4 text-center"
    >
      {/* Vertical separator on desktop (not first, not after 2nd on mobile) */}
      {index > 0 && index < 4 && (
        <div className="pointer-events-none absolute left-0 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/30 to-transparent md:block" />
      )}

      {/* Horizontal separator on mobile (not on last) */}
      {index < 3 && (
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-16 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/30 to-transparent md:hidden" />
      )}

      {/* Number with gold gradient + growth arrow */}
      <div className="flex items-baseline gap-1.5">
        <motion.span
          className={cn(
            'text-gold-gradient font-serif text-5xl font-light tracking-tight md:text-6xl',
            isComplete && 'stat-bounce'
          )}
        >
          {formatNumber(displayedValue)}
          <span className="font-serif text-4xl font-light md:text-5xl">{fig.suffix}</span>
        </motion.span>
        {/* Growth arrow indicator */}
        <motion.span
          initial={{ opacity: 0, y: 4 }}
          animate={isComplete ? { opacity: 1, y: -2 } : { opacity: 0, y: 4 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-gold-light text-lg font-light"
        >
          ↑
        </motion.span>
      </div>

      {/* Shimmer animation when counter completes */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isComplete ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mt-1 mb-2 h-px w-10 origin-center bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />

      {/* Label */}
      <span className="mt-3 text-xs font-medium uppercase tracking-[0.15em] text-white/50 md:text-sm">
        {fig.label}
      </span>
    </motion.div>
  );
}
