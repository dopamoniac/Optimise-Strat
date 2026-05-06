'use client';

import { useState } from 'react';
import { useRouter } from '@/lib/router';
import { LogoMark } from '@/components/luxury/LogoMark';
import { NAV_ITEMS, MEGA_MENU_SERVICES, BRAND } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Linkedin, Twitter, ArrowUp } from 'lucide-react';

export function Footer() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-ivory">
      {/* Thin gold line at the very top of footer */}
      <div className="h-[1px] w-full gold-shimmer" />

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
            <div className="flex items-center gap-3 mt-1">
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-gold/50 hover:text-gold hover:border-gold/40 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-gold/50 hover:text-gold hover:border-gold/40 transition-colors duration-300"
                aria-label="Twitter / X"
              >
                <Twitter className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Gold separator - visible on sm+ between columns */}
          {/* Column 2: Services */}
          <div className="flex flex-col gap-4 lg:border-l lg:border-gold/10 lg:pl-8">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {MEGA_MENU_SERVICES.slice(0, 6).map((service) => (
                <li key={service.hash}>
                  <button
                    onClick={() => navigate(service.hash)}
                    className="font-sans text-sm text-ivory/50 hover:text-gold-light transition-colors duration-200 text-left"
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="flex flex-col gap-4 lg:border-l lg:border-gold/10 lg:pl-8">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {NAV_ITEMS.filter((item) => item.hash !== '').slice(0, 6).map((item) => (
                <li key={item.hash}>
                  <button
                    onClick={() => navigate(item.hash)}
                    className="font-sans text-sm text-ivory/50 hover:text-gold-light transition-colors duration-200 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="flex flex-col gap-5 lg:border-l lg:border-gold/10 lg:pl-8">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light">
              Contact
            </h4>
            <ul className="flex flex-col gap-2.5 font-sans text-sm text-ivory/50">
              <li className="hover:text-gold-light transition-colors duration-200">{BRAND.email}</li>
              <li>{BRAND.phone}</li>
              <li>{BRAND.address}</li>
            </ul>

            {/* Newsletter */}
            <div className="flex flex-col gap-3 mt-2">
              <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light">
                Newsletter
              </h4>
              <p className="text-xs text-ivory/40 leading-relaxed">
                Recevez nos analyses juridiques et fiscales.
              </p>
              <div className="flex rounded-sm overflow-hidden">
                <input
                  type="email"
                  placeholder="Votre email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={cn(
                    'flex-1 min-w-0 px-4 py-3 text-sm font-sans',
                    'bg-deep-black border border-ivory/10 text-ivory placeholder-ivory/25',
                    'focus:border-gold focus:outline-none transition-all duration-300',
                    'focus:shadow-[0_0_0_2px_rgba(181,137,46,0.15)]'
                  )}
                />
                <button
                  className={cn(
                    'px-5 py-3 bg-gold text-white text-xs font-sans font-semibold',
                    'uppercase tracking-[0.1em]',
                    'hover:bg-gold-light transition-colors duration-300',
                    'border border-gold/20'
                  )}
                >
                  OK
                </button>
              </div>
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
              className="text-[11px] font-sans text-ivory/30 hover:text-gold-light transition-colors duration-200 tracking-wide"
            >
              Mentions légales
            </button>
            <span className="text-ivory/15">·</span>
            <button
              onClick={() => navigate('politique-confidentialite')}
              className="text-[11px] font-sans text-ivory/30 hover:text-gold-light transition-colors duration-200 tracking-wide"
            >
              Confidentialité
            </button>
            <span className="text-ivory/15">·</span>
            <button
              onClick={() => navigate('cookies')}
              className="text-[11px] font-sans text-ivory/30 hover:text-gold-light transition-colors duration-200 tracking-wide"
            >
              Cookies
            </button>
          </div>
        </div>

        {/* Back to top link */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-sans text-ivory/25 hover:text-gold-light transition-colors duration-300 uppercase tracking-[0.15em] group"
          >
            <span>Retour en haut</span>
            <ArrowUp className="w-3 h-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
