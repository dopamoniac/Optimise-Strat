'use client';

import { useState, useEffect, useCallback, useRef, createContext, useContext, type ReactNode, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, FileText, Briefcase, Globe, ArrowRight } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { SERVICES, BLOG_POSTS } from '@/lib/constants';
import { useFocusTrap } from '@/hooks/use-focus-trap';

// ============ TYPES ============
interface SearchItem {
  title: string;
  description: string;
  category: string;
  hash: string;
  type: 'page' | 'service' | 'blog';
}

// ============ CONTEXT ============
interface SearchContextType {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
}

const SearchContext = createContext<SearchContextType>({
  isOpen: false,
  toggle: () => {},
  open: () => {},
  close: () => {},
});

export function useSearchToggle() {
  return useContext(SearchContext);
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);

  return (
    <SearchContext.Provider value={{ isOpen, toggle, open, close }}>
      {children}
    </SearchContext.Provider>
  );
}

// ============ STATIC SEARCH DATA ============
const STATIC_PAGES: SearchItem[] = [
  { title: 'Accueil', description: 'Page principale du site OPTIMISE Strategy', category: 'Page', hash: '', type: 'page' },
  { title: 'Services', description: 'Nos 8 services de conseil en structuration juridique et fiscale', category: 'Page', hash: 'services', type: 'page' },
  { title: 'Méthode', description: 'Notre méthodologie en 6 étapes pour optimiser votre structure', category: 'Page', hash: 'methode', type: 'page' },
  { title: 'International', description: '12 juridictions stratégiques pour votre déploiement international', category: 'Page', hash: 'international', type: 'page' },
  { title: 'Études de cas', description: 'Nos réalisations et études de cas clients', category: 'Page', hash: 'etudes-de-cas', type: 'page' },
  { title: 'Offres', description: 'Nos packs de services adaptés à chaque étape de votre croissance', category: 'Page', hash: 'offres', type: 'page' },
  { title: 'À propos', description: 'Découvrez notre vision, notre expertise et notre équipe', category: 'Page', hash: 'a-propos', type: 'page' },
  { title: 'Actualités', description: 'Articles de blog sur la fiscalité, le droit et la stratégie', category: 'Page', hash: 'blog', type: 'page' },
  { title: 'Contact', description: 'Réservez un audit stratégique personnalisé', category: 'Page', hash: 'contact', type: 'page' },
];

function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [...STATIC_PAGES];

  for (const service of SERVICES) {
    items.push({
      title: service.title,
      description: service.shortDescription,
      category: 'Service',
      hash: `services/${service.slug}`,
      type: 'service',
    });
  }

  for (const post of BLOG_POSTS) {
    items.push({
      title: post.title,
      description: post.excerpt || '',
      category: `Blog — ${post.category}`,
      hash: `blog/${post.slug}`,
      type: 'blog',
    });
  }

  return items;
}

const SEARCH_INDEX = buildSearchIndex();

// ============ ICONS ============
const typeIcons: Record<string, typeof Globe> = {
  page: Globe,
  service: Briefcase,
  blog: FileText,
};

// ============ INNER OVERLAY (remounts on each open for clean state) ============
function SearchOverlayInner() {
  const { close } = useSearchToggle();
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(containerRef, true);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return SEARCH_INDEX.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [query]);

  // Focus input and lock body scroll on mount
  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 100);
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  // Keyboard navigation within results
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => Math.min(prev + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        navigate(results[activeIndex].hash);
        close();
      } else if (e.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [results, activeIndex, navigate, close]);

  // Scroll active item into view
  useEffect(() => {
    if (!resultsRef.current) return;
    const activeEl = resultsRef.current.querySelector(`[data-index="${activeIndex}"]`);
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const handleSelect = useCallback((item: SearchItem) => {
    navigate(item.hash);
    close();
  }, [navigate, close]);

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 z-[100]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Search Container */}
      <motion.div
        className="relative z-10 flex items-start justify-center pt-[15vh] px-4"
        initial={{ opacity: 0, y: -20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.96 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="w-full max-w-xl">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gold" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="Rechercher un service, article, page..."
              className="w-full h-14 pl-14 pr-14 bg-card rounded-sm border-2 border-gold/30 text-foreground font-sans text-base
                placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold transition-colors duration-300
                shadow-[0_25px_60px_rgba(0,0,0,0.35)]"
            />
            {query && (
              <button
                onClick={() => { setQuery(''); setActiveIndex(0); inputRef.current?.focus(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Effacer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Results */}
          <AnimatePresence>
            {query.trim() && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="mt-2 bg-card rounded-sm border border-gold/10 shadow-[0_25px_60px_rgba(0,0,0,0.25)] overflow-hidden"
              >
                {results.length === 0 ? (
                  <div className="px-5 py-10 text-center">
                    <p className="text-zinc-400 text-sm">Aucun résultat pour « {query} »</p>
                    <p className="text-zinc-300 text-xs mt-1">Essayez un autre terme de recherche</p>
                  </div>
                ) : (
                  <div ref={resultsRef} className="max-h-80 overflow-y-auto py-2">
                    <div className="px-5 py-2">
                      <p className="text-[10px] font-sans font-semibold uppercase tracking-[0.15em] text-zinc-400">
                        {results.length} résultat{results.length > 1 ? 's' : ''}
                      </p>
                    </div>
                    {results.map((item, idx) => {
                      const Icon = typeIcons[item.type] || Globe;
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={`${item.type}-${item.hash}`}
                          data-index={idx}
                          onClick={() => handleSelect(item)}
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={`w-full flex items-start gap-3 px-5 py-3 text-left transition-all duration-150
                            ${isActive ? 'bg-gold/5' : 'hover:bg-gold/5'}
                          `}
                        >
                          <div className={`w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-150
                            ${isActive ? 'bg-gold/15 text-gold' : 'bg-zinc-100 text-zinc-400'}
                          `}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className={`font-sans text-sm font-medium truncate transition-colors duration-150
                                ${isActive ? 'text-gold' : 'text-foreground'}
                              `}>
                                {item.title}
                              </span>
                              <span className={`text-[10px] font-sans uppercase tracking-wider flex-shrink-0 px-1.5 py-0.5 rounded-sm transition-colors duration-150
                                ${isActive ? 'bg-gold/10 text-gold' : 'bg-zinc-100 text-zinc-400'}
                              `}>
                                {item.category}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-400 mt-0.5 truncate">{item.description}</p>
                          </div>
                          <ArrowRight className={`w-4 h-4 flex-shrink-0 mt-1 transition-colors duration-150
                            ${isActive ? 'text-gold opacity-100' : 'text-zinc-300 opacity-0'}
                          `} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Footer hint */}
                <div className="px-5 py-2.5 border-t border-zinc-100 flex items-center gap-4 text-[10px] text-zinc-400">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-zinc-100 rounded text-zinc-500 font-mono text-[10px]">↑↓</kbd>
                    Naviguer
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-zinc-100 rounded text-zinc-500 font-mono text-[10px]">↵</kbd>
                    Ouvrir
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-zinc-100 rounded text-zinc-500 font-mono text-[10px]">esc</kbd>
                    Fermer
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Category quick links when empty */}
          {!query.trim() && (
            <div className="mt-2 bg-card rounded-sm border border-gold/10 shadow-[0_25px_60px_rgba(0,0,0,0.25)] overflow-hidden">
              <div className="px-5 py-3">
                <p className="text-[10px] font-sans font-semibold uppercase tracking-[0.15em] text-zinc-400 mb-3">
                  Navigation rapide
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Services', hash: 'services', icon: Briefcase },
                    { label: 'Méthode', hash: 'methode', icon: Globe },
                    { label: 'Blog', hash: 'blog', icon: FileText },
                  ].map(item => (
                    <button
                      key={item.hash}
                      onClick={() => { navigate(item.hash); close(); }}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-sm text-left text-zinc-500 hover:text-gold hover:bg-gold/5 transition-all duration-150"
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ============ SEARCH OVERLAY (wraps inner with AnimatePresence) ============
export function SearchOverlay() {
  const { isOpen } = useSearchToggle();

  return (
    <AnimatePresence>
      {isOpen && <SearchOverlayInner key="search-overlay" />}
    </AnimatePresence>
  );
}

// ============ KEYBOARD SHORTCUT HOOK ============
export function useSearchKeyboardShortcut() {
  const { toggle } = useSearchToggle();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggle]);
}
