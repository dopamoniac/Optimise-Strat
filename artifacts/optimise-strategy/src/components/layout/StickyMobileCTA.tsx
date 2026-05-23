'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from '@/lib/router';
import { cn } from '@/lib/utils';

/**
 * StickyMobileCTA — a fixed bottom CTA bar visible only on mobile (lg:hidden).
 * Appears after scrolling past the hero section (~80vh), with a smooth fade-in.
 * Uses z-40 and respects bottom safe-area for iOS devices.
 */
export function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);
  const { navigate } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past ~80vh (roughly past the hero)
      const heroThreshold = window.innerHeight * 0.8;
      setIsVisible(window.scrollY > heroThreshold);

      // Check if cookie banner is visible
      const cookieBanner = document.querySelector('[data-cookie-banner]');
      setCookieBannerVisible(cookieBanner !== null);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCTA = () => {
    navigate('contact');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={cn(
            'fixed bottom-0 left-0 right-0 z-40 lg:hidden',
            'safe-bottom px-4 pt-2'
          )}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            // Position above cookie banner if visible
            bottom: cookieBannerVisible ? '76px' : '0px',
          }}
        >
          <div className="relative">
            {/* Subtle top shadow to blend with content */}
            <div className="absolute -top-4 left-0 right-0 h-4 bg-gradient-to-t from-charcoal/80 to-transparent pointer-events-none" />
            <button
              onClick={handleCTA}
              className="w-full py-3.5 px-6 rounded-sm bg-gold font-sans text-sm font-semibold uppercase tracking-[0.1em] btn-sweep btn-ripple hover:bg-gold-light transition-colors duration-300 border border-gold/30 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] border-t-[0.8px] border-r-[0.8px] border-b-[0.8px] border-l-[0.8px] rounded-tl-[3333px] rounded-tr-[3333px] rounded-br-[3333px] rounded-bl-[3333px] opacity-[1] text-[#ffffff] pl-[4px] pr-[4px] pt-[4px] pb-[4px] mt-[4px] mb-[4px] ml-[4px] mr-[4px]"
            >
              Réserver un audit gratuit
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
