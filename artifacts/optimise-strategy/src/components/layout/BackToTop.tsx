'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * BackToTop — Enhanced circular button with scroll progress circle and tooltip.
 * Shows after 400px scroll, visible only on lg: screens.
 * SVG progress circle shows scroll percentage.
 */
export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    setIsVisible(scrollY > 400);

    // Calculate scroll percentage
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      setScrollPercent(Math.min((scrollY / docHeight) * 100, 100));
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Use rAF to avoid synchronous setState in effect body
    requestAnimationFrame(handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SVG progress circle config
  const size = 44;
  const strokeWidth = 2.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollPercent / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          className={cn(
            'fixed bottom-6 right-6 z-30',
            'hidden lg:flex',
            'group',
            'items-center justify-center',
          )}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={scrollToTop}
          aria-label="Retour en haut"
        >
          {/* Tooltip */}
          <span className={cn(
            'absolute right-full mr-3 px-3 py-1.5 rounded-sm',
            'bg-charcoal text-white text-xs font-sans whitespace-nowrap',
            'opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0',
            'transition-all duration-200 pointer-events-none',
            'shadow-lg',
          )}>
            Retour en haut
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-charcoal rotate-45" />
          </span>

          {/* Progress circle + button */}
          <div className="relative w-11 h-11">
            {/* Background circle */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox={`0 0 ${size} ${size}`}
              fill="none"
            >
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                className="text-gold/15"
              />
              {/* Progress arc */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                className="text-gold-light"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.15s ease-out' }}
              />
            </svg>

            {/* Gold circle background with arrow */}
            <div className={cn(
              'absolute inset-[5px] rounded-full',
              'bg-gold text-white',
              'flex items-center justify-center',
              'shadow-lg shadow-gold/20',
              'group-hover:bg-gold-light transition-colors duration-300',
            )}>
              <ChevronUp className="w-5 h-5" strokeWidth={2} />
            </div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
