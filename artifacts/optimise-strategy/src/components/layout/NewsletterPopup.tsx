'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { X, Mail, Sparkles } from 'lucide-react';

const STORAGE_KEY_SUBSCRIBED = 'optimise-newsletter-subscribed';
const STORAGE_KEY_DISMISSED = 'optimise-newsletter-dismissed';

const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const popupVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 28,
      delay: 0.05,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 10,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const hasTriggeredRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isAdminPage = useCallback(() => {
    if (typeof window === 'undefined') return true;
    const path = window.location.pathname.replace(/^\//, '');
    return path === 'admin' || path === 'admin-login';
  }, []);

  useEffect(() => {
    // Don't show on admin pages
    if (isAdminPage()) return;

    // Don't show if already subscribed
    if (localStorage.getItem(STORAGE_KEY_SUBSCRIBED)) return;

    // Don't show if already dismissed this session
    if (sessionStorage.getItem(STORAGE_KEY_DISMISSED)) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (hasTriggeredRef.current) return;
      // Detect exit intent: mouse moving toward top of viewport
      if (e.clientY <= 10 && e.relatedTarget == null) {
        hasTriggeredRef.current = true;
        // Small delay so it doesn't feel jarring
        setTimeout(() => setIsOpen(true), 300);
        window.removeEventListener('mouseleave', handleMouseLeave);
      }
    };

    window.addEventListener('mouseleave', handleMouseLeave);
    return () => window.removeEventListener('mouseleave', handleMouseLeave);
  }, [isAdminPage]);

  // Focus input when popup opens
  useEffect(() => {
    if (!isOpen || success) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 350);
    return () => clearTimeout(timer);
  }, [isOpen, success]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    sessionStorage.setItem(STORAGE_KEY_DISMISSED, 'true');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Veuillez saisir votre adresse e-mail.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
        localStorage.setItem(STORAGE_KEY_SUBSCRIBED, 'true');
      } else {
        setError(data.error || 'Une erreur est survenue. Veuillez réessayer.');
      }
    } catch {
      setError('Erreur de connexion. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          aria-modal="true"
          role="dialog"
          aria-label="Inscription à la newsletter"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Popup */}
          <motion.div
            variants={popupVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="glass-card card-gold-border relative w-full max-w-md rounded-xl overflow-hidden"
          >
            {/* Gold gradient accent line at top */}
            <div className="h-1 w-full bg-gradient-to-r from-gold via-gold-light to-gold" />

            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gold/10 hover:bg-gold/20 flex items-center justify-center transition-colors duration-200 z-10"
              aria-label="Fermer"
            >
              <X className="w-4 h-4 text-gold" />
            </button>

            <div className="p-6 sm:p-8">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-4"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    Merci pour votre inscription !
                  </h3>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    Vous recevrez bientôt nos analyses juridiques et fiscales dans votre boîte de réception.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-6 btn-sweep btn-gold-glow bg-gold text-white px-6 py-2.5 rounded-sm text-sm font-medium"
                  >
                    Fermer
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mb-5">
                    <Mail className="w-6 h-6 text-gold" />
                  </div>

                  {/* Heading */}
                  <h3 className="font-serif text-xl sm:text-2xl text-gold-gradient mb-3">
                    Ne manquez aucune actualité
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm font-light leading-relaxed mb-6">
                    Recevez nos analyses juridiques et fiscales directement dans votre
                    boîte de réception. Un e-mail par semaine maximum.
                  </p>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        ref={inputRef}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="votre@email.com"
                        className="input-luxury flex-1 text-sm w-full"
                        aria-label="Adresse e-mail"
                        disabled={loading}
                      />
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-sweep btn-gold-glow btn-ripple bg-gold text-white px-5 py-2.5 rounded-sm text-sm font-medium whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          "S'inscrire"
                        )}
                      </button>
                    </div>

                    {/* Error message */}
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-xs font-light"
                      >
                        {error}
                      </motion.p>
                    )}
                  </form>

                  {/* Disclaimer */}
                  <p className="text-muted-foreground/60 text-[11px] font-light mt-4 leading-relaxed">
                    En vous inscrivant, vous acceptez notre{' '}
                    <a
                      href="#politique-confidentialite"
                      className="text-gold/70 hover:text-gold link-gold transition-colors"
                      onClick={handleClose}
                    >
                      politique de confidentialité
                    </a>
                    .
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
