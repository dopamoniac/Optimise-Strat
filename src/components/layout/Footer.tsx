'use client';

import { useState } from 'react';
import { useRouter } from '@/lib/router';
import { LogoMark } from '@/components/luxury/LogoMark';
import { NAV_ITEMS, MEGA_MENU_SERVICES, BRAND } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Footer() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-charcoal text-ivory">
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
              <span className="font-serif text-lg font-medium tracking-wide text-ivory">
                OPTIMISE<span className="text-gold-light"> Strategy</span>
              </span>
            </button>
            <p className="font-sans text-sm text-ivory/60 leading-relaxed">
              Architectures Juridiques & Fiscales Sur Mesure. Depuis 2004.
            </p>
          </div>

          {/* Column 2: Services */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {MEGA_MENU_SERVICES.slice(0, 6).map((service) => (
                <li key={service.hash}>
                  <button
                    onClick={() => navigate(service.hash)}
                    className="font-sans text-sm text-ivory/60 hover:text-gold-light transition-colors duration-200 text-left"
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {NAV_ITEMS.filter((item) => item.hash !== '').slice(0, 6).map((item) => (
                <li key={item.hash}>
                  <button
                    onClick={() => navigate(item.hash)}
                    className="font-sans text-sm text-ivory/60 hover:text-gold-light transition-colors duration-200 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="flex flex-col gap-5">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light">
              Contact
            </h4>
            <ul className="flex flex-col gap-2.5 font-sans text-sm text-ivory/60">
              <li>{BRAND.email}</li>
              <li>{BRAND.phone}</li>
              <li>{BRAND.address}</li>
            </ul>

            {/* Newsletter */}
            <div className="flex flex-col gap-3 mt-2">
              <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold-light">
                Newsletter
              </h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={cn(
                    'flex-1 min-w-0 px-4 py-2.5 rounded-l-sm text-sm font-sans',
                    'bg-deep-black border border-ivory/10 text-ivory placeholder-ivory/30',
                    'focus:border-gold focus:outline-none transition-colors'
                  )}
                />
                <button
                  className={cn(
                    'px-4 py-2.5 rounded-r-sm bg-gold text-white text-xs font-sans font-semibold',
                    'uppercase tracking-wider',
                    'hover:bg-gold-light transition-colors duration-300'
                  )}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-ivory/40">
          <p>© {new Date().getFullYear()} {BRAND.name}. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('mentions-legales')}
              className="hover:text-gold-light transition-colors duration-200"
            >
              Mentions légales
            </button>
            <span className="text-ivory/20">·</span>
            <button
              onClick={() => navigate('politique-confidentialite')}
              className="hover:text-gold-light transition-colors duration-200"
            >
              Confidentialité
            </button>
            <span className="text-ivory/20">·</span>
            <button
              onClick={() => navigate('cookies')}
              className="hover:text-gold-light transition-colors duration-200"
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
