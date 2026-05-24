'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';

const NOTIFICATIONS = [
  'Alexandre D. de Londres a réservé un audit stratégique',
  'Sophie M. a rejoint notre programme d\'accompagnement',
  'Thomas B. a optimisé sa structure avec succès',
  'Marie L. de Lyon nous a fait confiance',
  'Pierre D. a économisé 42% sur sa fiscalité',
  'Isabelle F. de Bordeaux a pris rendez-vous',
  'Jean-Marc R. a restructuré son patrimoine',
  'Claire V. de Marseille nous recommande',
];

const INITIAL_DELAY = 8_000;
const DISPLAY_DURATION = 5_000;
const MIN_INTERVAL = 25_000;
const MAX_INTERVAL = 35_000;

function getRandomInterval() {
  return MIN_INTERVAL + Math.random() * (MAX_INTERVAL - MIN_INTERVAL);
}

function extractName(message: string): string {
  // Extracts the person's name (everything before the first verb-like action)
  const match = message.match(/^([^.]+?)(?:\s+(?:a|de|nous)\s)/);
  return match ? match[1].trim() : message.split(' ')[0];
}

export function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const dismissedRef = useRef(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cycleRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPausedRef = useRef(false);
  const isVisibleRef = useRef(true);

  const showNext = useCallback(() => {
    if (dismissedRef.current) return;

    setCurrentIndex((prev) => (prev + 1) % NOTIFICATIONS.length);
    setVisible(true);

    // Auto-dismiss after DISPLAY_DURATION
    timerRef.current = setTimeout(() => {
      setVisible(false);
    }, DISPLAY_DURATION);
  }, []);

  useEffect(() => {
    // Hidden on admin pages
    const path = window.location.pathname.replace(/^\//, '');
    if (path === 'admin' || path === 'admin-login') return;

    const scheduleNext = () => {
      if (dismissedRef.current) return;

      const interval = getRandomInterval();
      const remaining = interval;
      const startTime = Date.now();

      const tick = () => {
        if (dismissedRef.current) return;

        if (isPausedRef.current || !isVisibleRef.current) {
          // Reschedule remaining time
          cycleRef.current = setTimeout(tick, 200);
          return;
        }

        const elapsed = Date.now() - startTime;
        if (elapsed >= remaining) {
          showNext();
          // Schedule next cycle after display + gap
          cycleRef.current = setTimeout(scheduleNext, DISPLAY_DURATION + getRandomInterval());
        } else {
          cycleRef.current = setTimeout(tick, 200);
        }
      };

      cycleRef.current = setTimeout(tick, 200);
    };

    // Initial delay
    const initialTimer = setTimeout(() => {
      showNext();
      scheduleNext();
    }, INITIAL_DELAY);

    // Listen for visibility changes
    const handleVisibility = () => {
      isVisibleRef.current = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Pause on scroll
    let scrollTimer: ReturnType<typeof setTimeout> | null = null;
    const handleScrollStart = () => {
      isPausedRef.current = true;
      if (scrollTimer) clearTimeout(scrollTimer);
    };
    const handleScrollEnd = () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        isPausedRef.current = false;
      }, 500);
    };
    window.addEventListener('scroll', handleScrollStart, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });

    return () => {
      clearTimeout(initialTimer);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (cycleRef.current) clearTimeout(cycleRef.current);
      if (scrollTimer) clearTimeout(scrollTimer);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('scroll', handleScrollStart);
      window.removeEventListener('scrollend', handleScrollEnd);
    };
  }, [showNext]);

  const handleClose = useCallback(() => {
    dismissedRef.current = true;
    setVisible(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (cycleRef.current) clearTimeout(cycleRef.current);
  }, []);

  const currentMessage = NOTIFICATIONS[currentIndex];
  const name = extractName(currentMessage);

  // Parse out the rest of the message after the name
  const restOfMessage = currentMessage.replace(name + ' ', '');

  return (
    <div className="fixed bottom-6 left-6 z-40 sm:left-6 sm:max-w-sm w-[calc(100%-3rem)]">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.95 }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 30,
              opacity: { duration: 0.3 },
            }}
            className="glass-card rounded-lg shadow-lg border-l-[2px] border-gold px-4 py-3 relative overflow-hidden"
          >
            {/* Subtle gold shimmer on left edge */}
            <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-gold-light via-gold to-gold-light opacity-60" />

            <div className="flex items-start gap-3 pl-1">
              {/* Gold checkmark */}
              <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center">
                <Check className="w-3 h-3 text-gold" strokeWidth={3} />
              </div>

              {/* Message */}
              <p className="text-sm leading-snug flex-1 pr-6">
                <span className="font-semibold text-charcoal dark:text-ivory">
                  {name}
                </span>
                {' '}
                <span className="text-muted-foreground dark:text-muted-foreground">
                  {restOfMessage}
                </span>
              </p>

              {/* Close button */}
              <button
                onClick={handleClose}
                className="flex-shrink-0 absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center text-muted-foreground hover:text-charcoal dark:hover:text-ivory hover:bg-charcoal/5 dark:hover:bg-ivory/5 transition-colors"
                aria-label="Fermer la notification"
              >
                <X className="w-3 h-3" />
              </button>
            </div>

            {/* Subtle progress bar */}
            <motion.div
              className="absolute bottom-0 left-0 h-[1px] bg-gold/40"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: DISPLAY_DURATION / 1000, ease: 'linear' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
