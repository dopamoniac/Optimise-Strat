'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * BackToTop — a small circular button (40x40) that appears after scrolling 600px.
 * Fixed bottom-right position, visible only on lg: screens (mobile has StickyMobileCTA).
 * Gold circle with a ChevronUp icon, z-30 positioning.
 */
export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          className={cn(
            'fixed bottom-6 right-6 z-30',
            'hidden lg:flex',
            'w-10 h-10 rounded-full',
            'bg-gold text-white',
            'items-center justify-center',
            'shadow-lg shadow-gold/20',
            'hover:bg-gold-light transition-colors duration-300',
            'border border-gold-light/30'
          )}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={scrollToTop}
          aria-label="Retour en haut"
        >
          <ChevronUp className="w-5 h-5" strokeWidth={2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
