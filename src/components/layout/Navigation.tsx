'use client';

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  Sun,
  Moon,
  type LucideIcon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRouter } from '@/lib/router';
import { NAV_ITEMS, MEGA_MENU_SERVICES } from '@/lib/constants';
import { LogoMark } from '@/components/luxury/LogoMark';
import { cn } from '@/lib/utils';
import { SearchOverlay, useSearchToggle, useSearchKeyboardShortcut } from './SearchOverlay';

const megaMenuIcons: Record<string, LucideIcon> = {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
};

export function Navigation() {
  const { currentPath, navigate } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const megaMenuTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const { toggle: toggleSearch } = useSearchToggle();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Register global keyboard shortcut
  useSearchKeyboardShortcut();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mega menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus when navigating
  const handleNavigate = useCallback((path: string) => {
    setIsMobileOpen(false);
    setIsMegaMenuOpen(false);
    navigate(path);
  }, [navigate]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const handleMegaEnter = useCallback(() => {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    setIsMegaMenuOpen(true);
  }, []);

  const handleMegaLeave = useCallback(() => {
    megaMenuTimeout.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 200);
  }, []);

  const isActive = (hash: string) => {
    if (hash === '') return currentPath === '' || currentPath === '/';
    return currentPath.startsWith(hash);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'dark:bg-charcoal/90 bg-white/90 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.04),0_8px_24px_rgba(181,137,46,0.03)]'
            : 'dark:bg-charcoal bg-white'
        )}
        style={{
          borderBottom: isScrolled ? '1px solid rgba(181, 137, 46, 0.12)' : 'none',
        }}
      >
        {/* Thin gold shimmer line at the very top */}
        <div className="h-[1px] w-full gold-shimmer opacity-60" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavigate('')}
              className="flex items-center gap-3 group logo-hover-effect"
              aria-label="Accueil"
            >
              <LogoMark />
              <span className="hidden sm:block font-serif text-lg font-medium text-deep-black tracking-[0.12em]">
                OPTIMISE<span className="text-gold ml-0.5">Strategy</span>
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.hash}
                  ref={item.label === 'Services' ? megaMenuRef : undefined}
                  className="relative"
                  onMouseEnter={item.label === 'Services' ? handleMegaEnter : undefined}
                  onMouseLeave={item.label === 'Services' ? handleMegaLeave : undefined}
                >
                  <button
                    onClick={() => handleNavigate(item.hash)}
                    className={cn(
                      'nav-link-hover px-3 xl:px-4 py-2 text-xs font-sans font-medium uppercase tracking-[0.1em]',
                      'transition-colors duration-300 flex items-center gap-1',
                      isActive(item.hash)
                        ? 'text-gold'
                        : 'text-graphite hover:text-gold'
                    )}
                  >
                    {item.label}
                    {item.label === 'Services' && (
                      <ChevronDown
                        className={cn(
                          'w-3 h-3 transition-transform duration-300',
                          isMegaMenuOpen && 'rotate-180'
                        )}
                      />
                    )}
                  </button>

                  {/* Active gold dot indicator */}
                  {isActive(item.hash) && item.hash !== '' && (
                    <motion.div
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
                      layoutId="nav-indicator"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop Search + Theme Toggle + CTA + Mobile Toggle */}
            <div className="flex items-center gap-2">
              {/* Search button (desktop only) */}
              <button
                onClick={toggleSearch}
                className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-sm text-graphite hover:text-gold transition-colors duration-200"
                aria-label="Rechercher"
              >
                <Search className="w-4 h-4" />
                <span className="text-xs font-sans text-zinc-400">Rechercher</span>
                <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-500 dark:border-zinc-700 rounded border border-zinc-200 leading-none">⌘K</kbd>
              </button>

              {/* Theme toggle (md+ desktop/tablet) */}
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="group relative hidden md:flex items-center justify-center w-9 h-9 rounded-sm text-graphite dark:text-graphite hover:text-gold border border-transparent hover:border-gold/20 hover:bg-gold/5 transition-all duration-300"
                  aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
                  title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
                >
                  <motion.div
                    key={theme}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {theme === 'dark' ? (
                      <Sun className="w-5 h-5" strokeWidth={1.5} />
                    ) : (
                      <Moon className="w-5 h-5" strokeWidth={1.5} />
                    )}
                  </motion.div>
                  {/* Tooltip */}
                  <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-charcoal px-2 py-1 text-[10px] font-sans text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
                  </span>
                </button>
              )}

              {/* Mobile theme toggle (below md) */}
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="md:hidden flex items-center justify-center w-9 h-9 rounded-sm text-graphite hover:text-gold transition-colors duration-300"
                  aria-label={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4" strokeWidth={1.5} />
                  ) : (
                    <Moon className="w-4 h-4" strokeWidth={1.5} />
                  )}
                </button>
              )}

              <button
                onClick={() => handleNavigate('contact')}
                className={cn(
                  'hidden sm:inline-flex py-2.5 px-6 rounded-sm',
                  'bg-gold text-white font-sans text-xs font-semibold',
                  'uppercase tracking-[0.12em]',
                  'btn-sweep btn-ripple hover:bg-gold-light transition-colors duration-300',
                  'border border-gold/30'
                )}
              >
                Réserver un audit
              </button>

              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 text-graphite hover:text-gold transition-colors duration-200"
                aria-label={isMobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              >
                {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {isMegaMenuOpen && (
            <motion.div
              className="hidden lg:block absolute top-full left-0 right-0 bg-white border-b border-border shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={handleMegaEnter}
              onMouseLeave={handleMegaLeave}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {MEGA_MENU_SERVICES.map((service) => {
                    const Icon = megaMenuIcons[service.icon] || Building2;
                    return (
                      <button
                        key={service.hash}
                        onClick={() => handleNavigate(service.hash)}
                        className={cn(
                          'flex items-start gap-3 p-4 rounded-sm text-left',
                          'transition-all duration-300',
                          'hover:bg-gold/5'
                        )}
                      >
                        <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-gold" strokeWidth={1.5} />
                        </div>
                        <span className="font-sans text-sm text-graphite leading-snug">
                          {service.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Slide-in Panel */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop with opacity transition */}
            <motion.div
              className="fixed inset-0 z-40 bg-deep-black/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-sm bg-gradient-to-b from-white to-[#FAFAF7] shadow-2xl lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-col h-full">
                {/* Panel header */}
                {/* Decorative gold gradient line at top */}
                <div className="h-[2px] w-full bg-gradient-to-r from-gold via-gold-light to-gold" />
                <div className="flex items-center justify-between p-5 border-b border-gold/10">
                  <div className="flex items-center gap-3">
                    <LogoMark className="flex-shrink-0" />
                    <span className="font-serif text-lg font-medium text-deep-black dark:text-ivory tracking-[0.08em]">
                      OPTIMISE<span className="text-gold ml-0.5">Strategy</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-1 text-graphite hover:text-gold transition-colors"
                    aria-label="Fermer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation links */}
                <nav className="flex-1 overflow-y-auto py-4">
                  <ul className="flex flex-col">
                    {NAV_ITEMS.map((item, index) => (
                      <li key={item.hash}>
                        <button
                          onClick={() => handleNavigate(item.hash)}
                          className={cn(
                            'w-full px-6 py-3.5 text-left font-sans text-sm',
                            'transition-colors duration-200',
                            'relative',
                            isActive(item.hash)
                              ? 'text-gold font-medium bg-gold/5'
                              : 'text-graphite hover:text-gold hover:bg-gold/5'
                          )}
                        >
                          {item.label}
                          {/* Gold dot for active items */}
                          {isActive(item.hash) && (
                            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold" />
                          )}
                        </button>
                        {/* Gold dot separator between nav items */}
                        {index < NAV_ITEMS.length - 1 && (
                          <div className="flex items-center justify-center py-1">
                            <div className="w-1 h-1 rounded-full bg-gold/25" />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>

                  {/* Mobile mega menu services */}
                  <div className="px-6 pt-5 mt-3 border-t border-gold/15">
                    <p className="text-xs font-sans font-semibold uppercase tracking-[0.15em] text-gold mb-3">
                      Nos services
                    </p>
                    <ul className="flex flex-col gap-1">
                      {MEGA_MENU_SERVICES.map((service, index) => {
                        const Icon = megaMenuIcons[service.icon] || Building2;
                        return (
                          <li key={service.hash}>
                            <button
                              onClick={() => handleNavigate(service.hash)}
                              className="flex items-center gap-2.5 w-full px-3 py-2 text-left text-sm text-graphite hover:text-gold transition-colors rounded-sm hover:bg-gold/5"
                            >
                              <Icon className="w-4 h-4 text-gold" strokeWidth={1.5} />
                              {service.label}
                            </button>
                            {/* Gold separator between services */}
                            {index < MEGA_MENU_SERVICES.length - 1 && (
                              <div className="ml-9 h-px bg-gradient-to-r from-gold/8 to-transparent" />
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </nav>

                {/* Mobile CTA */}
                <div className="p-5 border-t border-gold/15">
                  <button
                    onClick={() => handleNavigate('contact')}
                    className={cn(
                      'w-full py-3.5 px-6 rounded-sm',
                      'bg-gold text-white font-sans text-sm font-semibold',
                      'uppercase tracking-[0.12em]',
                      'btn-sweep btn-ripple hover:bg-gold-light transition-colors duration-300',
                      'border border-gold/30',
                      'shadow-[0_2px_8px_rgba(181,137,46,0.25)]'
                    )}
                  >
                    Prendre rendez-vous
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <SearchOverlay />

      {/* Spacer for fixed header */}
      <div className="h-[calc(4rem+1px)] sm:h-[calc(5rem+1px)]" />
    </>
  );
}
