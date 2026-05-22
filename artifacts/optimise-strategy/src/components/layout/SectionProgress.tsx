'use client';

import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

// ───────────────────────────────────────────────────────────
// Section definitions for progress tracking
// ───────────────────────────────────────────────────────────
interface SectionDef {
  id: string;
  label: string;
}

const HOME_SECTIONS: SectionDef[] = [
  { id: 'hero', label: 'Accueil' },
  { id: 'key-figures', label: 'Chiffres clés' },
  { id: 'positioning', label: 'Positionnement' },
  { id: 'services', label: 'Services' },
  { id: 'method', label: 'Méthode' },
  { id: 'trust', label: 'Confiance' },
  { id: 'comparison', label: 'Comparaison' },
  { id: 'testimonials', label: 'Témoignages' },
  { id: 'video', label: 'Vidéos' },
  { id: 'why-choose', label: 'Avantages' },
  { id: 'cta', label: 'Contact' },
];

// ───────────────────────────────────────────────────────────
// Subscribe to navigation changes without setState in effect
// ───────────────────────────────────────────────────────────
function subscribeToNavigation(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}

function getIsHomePage() {
  if (typeof window === 'undefined') return true;
  const path = window.location.pathname;
  return path === '/' || path === '';
}

// ───────────────────────────────────────────────────────────
// SectionProgress Component
// ───────────────────────────────────────────────────────────
export function SectionProgress() {
  const [activeSection, setActiveSection] = useState(0);
  const isHomePage = useSyncExternalStore(
    subscribeToNavigation,
    getIsHomePage,
    () => true // SSR default
  );

  useEffect(() => {
    if (!isHomePage) return;

    const selectors = ['section', '[data-section-id]'];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const sectionId = el.getAttribute('data-section-id') || '';
            const idx = HOME_SECTIONS.findIndex((s) => s.id === sectionId);
            if (idx >= 0) {
              setActiveSection(idx);
            }
          }
        });
      },
      {
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0,
      }
    );

    // Map section elements to section IDs
    const allSections = document.querySelectorAll(selectors.join(','));
    allSections.forEach((el, idx) => {
      if (idx < HOME_SECTIONS.length) {
        el.setAttribute('data-section-id', HOME_SECTIONS[idx].id);
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [isHomePage]);

  const scrollToSection = useCallback((index: number) => {
    if (typeof window === 'undefined') return;
    const allSections = document.querySelectorAll('section, [data-section-id]');
    if (allSections[index]) {
      allSections[index].scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <AnimatePresence>
      {isHomePage && (
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 1.5 }}
          className="fixed right-4 top-1/2 z-30 hidden xl:flex flex-col items-center gap-3"
          aria-label="Progression des sections"
        >
          {/* Vertical connecting line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gold/10" />

          {HOME_SECTIONS.map((section, index) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(index)}
              className={cn(
                'section-progress-dot relative z-10 flex items-center justify-center',
                'w-2.5 h-2.5 rounded-full transition-all duration-300',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1',
                index === activeSection
                  ? 'active bg-gold'
                  : 'bg-gold/20 hover:bg-gold/40'
              )}
              aria-label={section.label}
              aria-current={index === activeSection ? 'true' : undefined}
            />
          ))}

          {/* Progress indicator line that fills */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-0 w-px bg-gold/60 origin-top"
            animate={{ height: `${((activeSection + 1) / HOME_SECTIONS.length) * 100}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

export default SectionProgress;
