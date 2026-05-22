'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { MessageSquare, X, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// ── Animation variants ──────────────────────────────────────────
const fabVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.6,
    y: 20,
    transition: { duration: 0.25 },
  },
};

const popupVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    y: 16,
    originX: 1,
    originY: 1,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.85,
    y: 16,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};

const tooltipVariants: Variants = {
  hidden: { opacity: 0, x: 8, scale: 0.9 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    x: 8,
    scale: 0.9,
    transition: { duration: 0.2 },
  },
};

// ── Types ───────────────────────────────────────────────────────
type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// ── Component ───────────────────────────────────────────────────
export function FloatingContact() {
  const [isFabVisible, setIsFabVisible] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isAdminPage, setIsAdminPage] = useState(false);
  const tooltipTimerRef = useRef<ReturnType<typeof setTimeout> | number | null>(null);

  // Detect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Detect admin page via path
  useEffect(() => {
    const checkPath = () => {
      const path = window.location.pathname.replace(/^\//, '');
      setIsAdminPage(path === 'admin' || path === 'admin-login');
    };
    checkPath();
    window.addEventListener('popstate', checkPath);
    return () => window.removeEventListener('popstate', checkPath);
  }, []);

  // Show FAB after 300px scroll
  const handleScroll = useCallback(() => {
    setIsFabVisible(window.scrollY > 300);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Use rAF to avoid synchronous setState in effect body
    requestAnimationFrame(handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Show tooltip after 5 seconds (only when FAB visible and popup closed)
  // Hide immediately when FAB hidden or popup opened (via requestAnimationFrame)
  useEffect(() => {
    if (isFabVisible && !isPopupOpen) {
      tooltipTimerRef.current = setTimeout(() => {
        setShowTooltip(true);
      }, 5000);
    } else {
      tooltipTimerRef.current = requestAnimationFrame(() => {
        setShowTooltip(false);
      });
    }

    return () => {
      if (tooltipTimerRef.current) {
        clearTimeout(tooltipTimerRef.current);
      }
    };
  }, [isFabVisible, isPopupOpen]);

  // ── Escape to close ──
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isPopupOpen) {
        setIsPopupOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPopupOpen]);

  // ── Form handlers ────────────────────────────────────────────
  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isValid = (): boolean => {
    const { name, email } = formData;
    return (
      name.trim().length >= 2 &&
      email.trim().length > 0 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValid() || formStatus === 'loading') return;

    setFormStatus('loading');

    try {
      // Split name into firstName / lastName
      const nameParts = formData.name.trim().split(/\s+/);
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || firstName;

      const payload = {
        firstName,
        lastName,
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        message: formData.message.trim() || null,
        consent: true,
        honeypot: '',
      };

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setFormStatus('success');
        toast.success(
          'Votre message a bien été envoyé. Notre équipe vous recontactera sous 24h.'
        );

        // Collapse back to FAB after success
        setTimeout(() => {
          setIsPopupOpen(false);
          // Reset form after popup closes
          setTimeout(() => {
            setFormData({ name: '', email: '', phone: '', message: '' });
            setFormStatus('idle');
          }, 300);
        }, 1500);
      } else {
        const data = await res.json().catch(() => ({}));
        setFormStatus('error');
        toast.error(
          (data as { error?: string }).error ||
            'Une erreur est survenue. Veuillez réessayer.'
        );
        // Reset error state after a moment so user can retry
        setTimeout(() => setFormStatus('idle'), 3000);
      }
    } catch {
      setFormStatus('error');
      toast.error('Erreur de connexion. Veuillez vérifier votre réseau.');
      setTimeout(() => setFormStatus('idle'), 3000);
    }
  };

  // Don't render on admin pages
  if (isAdminPage) return null;

  return (
    <>
      {/* ── FAB Button ── */}
      <AnimatePresence>
        {isFabVisible && (
          <motion.button
            className={cn(
              'fixed z-50',
              // Mobile: bottom-6 right-6; Desktop: higher to avoid BackToTop overlap
              'bottom-6 right-6 lg:bottom-[5.5rem] lg:right-6',
              'w-14 h-14 rounded-full',
              'bg-gold text-white',
              'flex items-center justify-center',
              'shadow-lg shadow-gold/25',
              'hover:bg-gold-light',
              'transition-colors duration-300',
              // Pulsing animation to draw attention
              'subtle-pulse-gold',
              'group',
            )}
            variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : fabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsPopupOpen((prev) => !prev)}
            aria-label="Ouvrir le formulaire de contact rapide"
            aria-expanded={isPopupOpen}
            whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {isPopupOpen ? (
                <motion.span
                  key="close"
                  initial={prefersReducedMotion ? {} : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? {} : { rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6" strokeWidth={2} />
                </motion.span>
              ) : (
                <motion.span
                  key="message"
                  initial={prefersReducedMotion ? {} : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? {} : { rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MessageSquare className="w-6 h-6" strokeWidth={2} />
                </motion.span>
              )}
            </AnimatePresence>

            {/* Tooltip — "Besoin d'aide ?" */}
            <AnimatePresence>
              {showTooltip && !isPopupOpen && (
                <motion.span
                  className={cn(
                    'absolute right-full mr-3 px-3 py-1.5',
                    'bg-charcoal text-white text-xs font-sans',
                    'whitespace-nowrap rounded-sm',
                    'shadow-lg pointer-events-none',
                    'flex items-center',
                  )}
                  variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : tooltipVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  Besoin d&apos;aide ?
                  <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-charcoal rotate-45" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Popup Card ── */}
      <AnimatePresence>
        {isPopupOpen && isFabVisible && (
          <>
            {/* Backdrop overlay for mobile */}
            <motion.div
              className="fixed inset-0 bg-charcoal/20 backdrop-blur-[2px] z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsPopupOpen(false)}
              aria-hidden="true"
            />

            {/* Popup card */}
            <motion.div
              className={cn(
                'fixed z-50',
                // Position above FAB
                'bottom-6 right-6 lg:bottom-[5.5rem] lg:right-6',
                // Width: full on mobile, fixed on desktop
                'left-3 right-3 sm:left-auto sm:right-6 sm:w-[360px]',
                'lg:left-auto lg:right-6 lg:w-[360px]',
              )}
              variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : popupVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ originX: 1, originY: 1 }}
            >
              <div
                className={cn(
                  'card-luxury rounded-sm bg-card p-5',
                  'border border-gold/15',
                )}
                role="dialog"
                aria-label="Formulaire de contact rapide"
                aria-modal="false"
              >
                {/* ── Header ── */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-serif text-lg text-foreground leading-tight">
                      Contact rapide
                    </h3>
                    <p className="text-xs text-muted-foreground font-light mt-0.5">
                      Réponse sous 24h
                    </p>
                  </div>
                  <button
                    onClick={() => setIsPopupOpen(false)}
                    className={cn(
                      'w-8 h-8 rounded-full',
                      'flex items-center justify-center',
                      'text-muted-foreground hover:text-foreground',
                      'hover:bg-muted/50',
                      'transition-colors duration-200',
                    )}
                    aria-label="Fermer"
                  >
                    <X className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>

                {/* ── Gold divider ── */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-4" />

                {/* ── Form ── */}
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fc-name"
                      className="text-xs text-foreground/70 font-light"
                    >
                      Nom complet <span className="text-gold">*</span>
                    </label>
                    <input
                      id="fc-name"
                      type="text"
                      placeholder="Jean Dupont"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      required
                      className={cn(
                        'input-luxury w-full text-sm font-light',
                        'h-10 rounded-sm',
                      )}
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fc-email"
                      className="text-xs text-foreground/70 font-light"
                    >
                      Email <span className="text-gold">*</span>
                    </label>
                    <input
                      id="fc-email"
                      type="email"
                      placeholder="jean@exemple.com"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      required
                      className={cn(
                        'input-luxury w-full text-sm font-light',
                        'h-10 rounded-sm',
                      )}
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fc-phone"
                      className="text-xs text-foreground/70 font-light"
                    >
                      Téléphone
                    </label>
                    <input
                      id="fc-phone"
                      type="tel"
                      placeholder="+33 6 12 34 56 78"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={cn(
                        'input-luxury w-full text-sm font-light',
                        'h-10 rounded-sm',
                      )}
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fc-message"
                      className="text-xs text-foreground/70 font-light"
                    >
                      Message
                    </label>
                    <textarea
                      id="fc-message"
                      placeholder="Décrivez brièvement votre besoin..."
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      rows={3}
                      className={cn(
                        'input-luxury w-full text-sm font-light',
                        'rounded-sm resize-none',
                      )}
                    />
                  </div>

                  {/* Submit button */}
                  <AnimatePresence mode="wait">
                    {formStatus === 'success' ? (
                      <motion.div
                        key="success"
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        className="flex items-center justify-center gap-2 py-2.5 text-gold"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-sm font-medium">Message envoyé !</span>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="submit"
                        type="submit"
                        disabled={!isValid() || formStatus === 'loading'}
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? {} : { opacity: 0, y: -8 }}
                        className={cn(
                          'w-full py-2.5 px-4',
                          'btn-sweep btn-ripple',
                          'bg-gold text-white',
                          'rounded-sm',
                          'text-sm font-medium',
                          'flex items-center justify-center gap-2',
                          'transition-all duration-300',
                          'hover:bg-gold-light',
                          // Disabled state
                          (!isValid() || formStatus === 'loading')
                            ? 'opacity-50 cursor-not-allowed'
                            : 'cursor-pointer',
                        )}
                      >
                        {formStatus === 'loading' ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Envoi en cours...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Envoyer</span>
                          </>
                        )}
                      </motion.button>
                    )}
                  </AnimatePresence>

                  {/* Privacy note */}
                  <p className="text-[10px] text-muted-foreground/60 font-light text-center pt-1">
                    En soumettant ce formulaire, vous acceptez notre{' '}
                    <a
                      href="#politique-confidentialite"
                      className="text-gold/70 hover:text-gold underline underline-offset-2 transition-colors"
                    >
                      politique de confidentialité
                    </a>
                    .
                  </p>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
