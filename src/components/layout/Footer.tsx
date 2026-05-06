'use client';

import { useState } from 'react';
import { useRouter } from '@/lib/router';
import { LogoMark } from '@/components/luxury/LogoMark';
import { NAV_ITEMS, MEGA_MENU_SERVICES, BRAND } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Linkedin, Twitter, ArrowUp, Check, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export function Footer() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setEmail('');
        toast.success('Merci pour votre inscription !');
        // Reset after a few seconds so user can subscribe with another email
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Une erreur est survenue. Veuillez réessayer.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Erreur de connexion. Veuillez réessayer.');
    }
  };

  return (
    <footer className="safe-bottom bg-charcoal text-ivory grain-subtle relative overflow-hidden">
      {/* Gold decorative shimmer line at top of footer */}
      <div className="h-[2px] w-full gold-shimmer" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-5">
            <button
              onClick={() => navigate('')}
              className="flex items-center gap-3 self-start"
              aria-label="Accueil"
            >
              <LogoMark className="flex-shrink-0 [&_circle]:stroke-[#D6B76A] [&_line]:stroke-[#D6B76A]" />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-medium tracking-[0.08em] text-ivory">
                  OPTIMISE<span className="text-gold-light ml-0.5">Strategy</span>
                </span>
                <span className="text-[10px] font-sans text-ivory/40 tracking-[0.06em] mt-0.5">
                  Architectures Juridiques & Fiscales Sur Mesure
                </span>
              </div>
            </button>
            <p className="font-sans text-sm text-ivory/50 leading-relaxed">
              Depuis 2004, nous accompagnons entrepreneurs et dirigeants dans l&apos;optimisation
              légale de leurs structures, en France comme à l&apos;international.
            </p>

            {/* Social media links */}
            <div className="flex items-center gap-3 mt-1 float-gentle">
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-gold/50 hover:text-gold hover:border-gold/40 transition-colors duration-300 icon-hover-bounce"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-gold/50 hover:text-gold hover:border-gold/40 transition-colors duration-300 icon-hover-bounce"
                aria-label="Twitter / X"
              >
                <Twitter className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Gold separator - visible on sm+ between columns */}
          {/* Column 2: Services */}
          <div className="flex flex-col gap-4 lg:border-l lg:border-gold/10 lg:pl-8">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light heading-glow">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {MEGA_MENU_SERVICES.slice(0, 6).map((service) => (
                <li key={service.hash}>
                  <button
                    onClick={() => navigate(service.hash)}
                    className="font-sans text-sm text-ivory/50 hover:text-gold-light transition-colors duration-200 text-left link-gold hover-slide-underline"
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="flex flex-col gap-4 lg:border-l lg:border-gold/10 lg:pl-8">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light heading-glow">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {NAV_ITEMS.filter((item) => item.hash !== '').slice(0, 6).map((item) => (
                <li key={item.hash}>
                  <button
                    onClick={() => navigate(item.hash)}
                    className="font-sans text-sm text-ivory/50 hover:text-gold-light transition-colors duration-200 text-left link-gold hover-slide-underline"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="flex flex-col gap-5 lg:border-l lg:border-gold/10 lg:pl-8">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light heading-glow">
              Contact
            </h4>
            <ul className="flex flex-col gap-2.5 font-sans text-sm text-ivory/50">
              <li className="hover:text-gold-light transition-colors duration-200">{BRAND.email}</li>
              <li>{BRAND.phone}</li>
              <li>{BRAND.address}</li>
            </ul>

            {/* Newsletter */}
            <div className="flex flex-col gap-3 mt-2">
              <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light heading-glow">
                Newsletter
              </h4>
              <p className="text-xs text-ivory/40 leading-relaxed">
                Recevez nos analyses juridiques et fiscales.
              </p>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-sm bg-gold/10 border border-gold/15"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-5 h-5 rounded-full bg-gold flex items-center justify-center flex-shrink-0"
                  >
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    className="text-xs font-sans text-gold-light"
                  >
                    Merci pour votre inscription !
                  </motion.span>
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2 focus-ring-gold rounded-sm border border-transparent p-1 -m-1">
                  <div className="flex rounded-sm overflow-hidden">
                    <input
                      type="email"
                      placeholder="Votre email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') {
                          setStatus('idle');
                          setErrorMessage('');
                        }
                      }}
                      required
                      disabled={status === 'loading'}
                      className={cn(
                        'flex-1 min-w-0 px-4 py-3 text-sm font-sans',
                        'bg-deep-black border border-ivory/10 text-ivory placeholder-ivory/25',
                        'focus:border-gold focus:outline-none transition-all duration-300',
                        'focus:shadow-[0_0_0_3px_rgba(181,137,46,0.25),0_0_12px_rgba(181,137,46,0.1)]',
                        'disabled:opacity-50',
                        'rounded-sm',
                        status === 'error' && 'border-red-400/40 focus:border-red-400/60'
                      )}
                    />
                    <button
                      type="submit"
                      disabled={status === 'loading' || !email.trim()}
                      className={cn(
                        'px-5 py-3 text-xs font-sans font-semibold',
                        'uppercase tracking-[0.1em] flex items-center justify-center gap-1.5',
                        'transition-colors duration-300 btn-magnetic',
                        'border border-gold/20',
                        status === 'loading'
                          ? 'bg-gold/60 text-white cursor-wait'
                          : 'bg-gold text-white hover:bg-gold-light disabled:opacity-40 disabled:cursor-not-allowed'
                      )}
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span className="hidden sm:inline">...</span>
                        </>
                      ) : (
                        'OK'
                      )}
                    </button>
                  </div>
                  {status === 'error' && errorMessage && (
                    <div className="flex items-center gap-1.5 text-xs text-red-400/80 font-sans">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-sans text-ivory/30 tracking-wide leading-relaxed text-center sm:text-left">
            © {new Date().getFullYear()} {BRAND.name} — Tous droits réservés. Cabinet de conseil en optimisation juridique et fiscale.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('mentions-legales')}
              className="text-[11px] font-sans text-ivory/30 hover:text-gold-light transition-colors duration-200 tracking-wide link-gold hover-slide-underline"
            >
              Mentions légales
            </button>
            <span className="text-ivory/15">·</span>
            <button
              onClick={() => navigate('politique-confidentialite')}
              className="text-[11px] font-sans text-ivory/30 hover:text-gold-light transition-colors duration-200 tracking-wide link-gold hover-slide-underline"
            >
              Confidentialité
            </button>
            <span className="text-ivory/15">·</span>
            <button
              onClick={() => navigate('politique-cookies')}
              className="text-[11px] font-sans text-ivory/30 hover:text-gold-light transition-colors duration-200 tracking-wide link-gold hover-slide-underline"
            >
              Cookies
            </button>
          </div>
        </div>

        {/* Back to top link */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-sans text-ivory/25 hover:text-gold-light transition-colors duration-300 uppercase tracking-[0.15em] group btn-magnetic"
          >
            <span>Retour en haut</span>
            <ArrowUp className="w-3 h-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
