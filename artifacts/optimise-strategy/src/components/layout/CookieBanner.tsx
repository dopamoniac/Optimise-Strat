'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from '@/lib/router';
import { useFocusTrap } from '@/hooks/use-focus-trap';
import CookiePreferences from './CookiePreferences';

const COOKIE_KEY = 'optimise-cookie-consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const { navigate } = useRouter();
  const bannerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(bannerRef, visible);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const consent = localStorage.getItem(COOKIE_KEY);
      if (!consent) {
        timer = setTimeout(() => setVisible(true), 2000);
      }
    } catch {
      // localStorage not available (SSR)
    }
    return () => { if (timer !== undefined) clearTimeout(timer); };
  }, []);

  const dismissBanner = useCallback(() => {
    setVisible(false);
  }, []);

  const handleAccept = () => {
    try { localStorage.setItem(COOKIE_KEY, 'accepted'); } catch {}
    dismissBanner();
  };

  const handleReject = () => {
    try { localStorage.setItem(COOKIE_KEY, 'rejected'); } catch {}
    dismissBanner();
  };

  const handleClose = () => {
    dismissBanner();
  };

  const handlePrefSaved = () => {
    try { localStorage.setItem(COOKIE_KEY, 'accepted'); } catch {}
    dismissBanner();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={bannerRef}
          data-cookie-banner
          role="dialog"
          aria-label="Consentement aux cookies"
          className="fixed bottom-0 left-0 right-0 z-[60]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="bg-card/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
            {/* Gold gradient top border (1px) */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="px-4 sm:px-6 max-w-7xl mx-auto py-2 sm:py-0 sm:h-12 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-4">
              {/* Row 1 on mobile: message + privacy link */}
              <div className="flex items-center gap-2 flex-wrap justify-center sm:contents">
                <span className="text-xs sm:text-[13px] text-muted-foreground whitespace-nowrap flex-shrink-0">
                  🛡️ Ce site utilise des cookies.
                </span>
                <button
                  onClick={() => navigate('politique-confidentialite')}
                  className="text-xs sm:text-[13px] text-gold hover:text-gold-light transition-colors underline underline-offset-2 decoration-gold/30 hover:decoration-gold whitespace-nowrap"
                >
                  Politique
                </button>
              </div>
              {/* Row 2 on mobile: action buttons */}
              <div className="flex items-center justify-center gap-1.5 sm:contents">
                <button
                  onClick={() => setShowPrefs(true)}
                  className="px-3 py-1.5 sm:py-1 rounded-sm border border-gold/15 text-[11px] sm:text-xs font-sans font-medium uppercase tracking-[0.08em] text-foreground/60 hover:border-gold/40 hover:text-gold transition-all duration-300 bg-transparent whitespace-nowrap"
                >
                  Préférences
                </button>
                <button
                  onClick={handleAccept}
                  className="px-3 py-1.5 sm:py-1 rounded-sm bg-gold text-white text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.1em] hover:bg-gold-light transition-colors duration-300 border border-gold/20 whitespace-nowrap"
                >
                  Accepter
                </button>
                <button
                  onClick={handleReject}
                  className="px-3 py-1.5 sm:py-1 rounded-sm border border-gold/15 text-[11px] sm:text-xs font-sans font-medium uppercase tracking-[0.08em] text-foreground/60 hover:border-gold/40 hover:text-gold transition-all duration-300 bg-transparent whitespace-nowrap"
                >
                  Refuser
                </button>
              </div>

              {/* Close button */}
              <button
                onClick={handleClose}
                className="p-1 text-muted-foreground/30 hover:text-gold transition-colors duration-300 flex-shrink-0 ml-1"
                aria-label="Fermer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
      {/* Cookie Preferences Panel */}
      <CookiePreferences
        open={showPrefs}
        onClose={() => setShowPrefs(false)}
        onSaved={handlePrefSaved}
      />
    </AnimatePresence>
  );
}
