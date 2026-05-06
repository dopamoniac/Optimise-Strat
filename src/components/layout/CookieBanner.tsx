'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck } from 'lucide-react';
import { useRouter } from '@/lib/router';

const COOKIE_KEY = 'optimise-cookie-consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const { navigate } = useRouter();

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY);
    if (!consent) {
      // Elegant delay so it doesn't flash on first load
      const timer = setTimeout(() => setVisible(true), 2000);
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
          data-cookie-banner
          className="fixed bottom-0 left-0 right-0 z-[60] p-4 sm:p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative max-w-2xl mx-auto bg-white/95 backdrop-blur-md shadow-[0_-8px_40px_rgba(0,0,0,0.08),0_0_0_1px_rgba(181,137,46,0.08)] rounded-sm overflow-hidden">
            {/* Subtle gold top border */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="w-4 h-4 text-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-medium text-deep-black tracking-wide">
                        Votre confidentialité nous engage
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <p className="font-sans text-[13px] text-muted-foreground leading-[1.75] mb-1">
                    Nous employons des cookies essentiels au fonctionnement de notre site ainsi que
                    des traceurs analytiques afin de comprendre l&apos;utilisation de nos services
                    et d&apos;améliorer votre expérience.
                  </p>
                  <p className="font-sans text-[13px] text-muted-foreground leading-[1.75] mb-4">
                    Pour en savoir plus sur notre politique de collecte, consultez notre{' '}
                    <button
                      onClick={() => navigate('politique-confidentialite')}
                      className="text-gold hover:text-gold-light transition-colors underline underline-offset-2 decoration-gold/30 hover:decoration-gold"
                    >
                      politique de confidentialité
                    </button>
                    .
                  </p>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <button
                      onClick={handleAccept}
                      className="py-2.5 px-6 rounded-sm bg-gold text-white text-xs font-sans font-semibold uppercase tracking-[0.12em] btn-sweep btn-ripple hover:bg-gold-light transition-colors duration-300 border border-gold/20"
                    >
                      Accepter les cookies
                    </button>
                    <button
                      onClick={handleReject}
                      className="py-2.5 px-6 rounded-sm border border-gold/15 text-xs font-sans font-medium uppercase tracking-[0.1em] text-graphite hover:border-gold/40 hover:text-gold transition-all duration-300 bg-transparent"
                    >
                      Refuser
                    </button>
                  </div>

                  {/* Compliance note */}
                  <p className="mt-3.5 font-sans text-[11px] text-muted-foreground/50 leading-relaxed">
                    En acceptant, vous consentez à notre utilisation des cookies.
                  </p>
                </div>

                {/* Close button */}
                <button
                  onClick={handleClose}
                  className="p-1.5 text-muted-foreground/40 hover:text-gold transition-colors duration-300 flex-shrink-0 mt-0.5"
                  aria-label="Fermer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
