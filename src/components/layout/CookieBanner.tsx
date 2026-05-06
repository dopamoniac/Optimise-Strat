'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const COOKIE_KEY = 'optimise-cookie-consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY);
    if (!consent) {
      // Slight delay so it doesn't flash on first load
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_KEY, 'accepted');
    setVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem(COOKIE_KEY, 'rejected');
    setVisible(false);
  };

  const handleClose = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-[60] p-4 sm:p-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="max-w-3xl mx-auto bg-white border border-border shadow-[0_-4px_30px_rgba(0,0,0,0.08)] rounded-sm p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1 h-4 bg-gold rounded-full" />
                  <h3 className="font-serif text-base font-medium text-deep-black">
                    Cookies & Confidentialité
                  </h3>
                </div>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  Nous utilisons des cookies pour améliorer votre expérience sur notre site, mesurer l&apos;audience
                  et vous proposer des contenus adaptés. En poursuivant votre navigation, vous acceptez
                  notre{' '}
                  <a href="#politique-confidentialite" className="text-gold hover:text-gold-light transition-colors underline underline-offset-2">
                    politique de confidentialité
                  </a>.
                </p>
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={handleAccept}
                    className="py-2 px-5 rounded-sm bg-gold text-white text-xs font-sans font-semibold uppercase tracking-wider btn-sweep hover:bg-gold-light transition-colors duration-300"
                  >
                    Accepter
                  </button>
                  <button
                    onClick={handleReject}
                    className="py-2 px-5 rounded-sm border border-border text-xs font-sans font-medium uppercase tracking-wider text-graphite hover:border-gold hover:text-gold transition-all duration-300"
                  >
                    Refuser
                  </button>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-1 text-muted-foreground hover:text-gold transition-colors duration-200 flex-shrink-0"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
