'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

const STORAGE_KEY = 'optimise-cookie-preferences';

interface CookieCategory {
  id: string;
  name: string;
  description: string;
  required: boolean;
}

const CATEGORIES: CookieCategory[] = [
  {
    id: 'necessary',
    name: 'Nécessaires',
    description: 'Cookies indispensables au fonctionnement du site',
    required: true,
  },
  {
    id: 'analytics',
    name: 'Analytiques',
    description:
      'Nous utilisons des cookies pour comprendre comment vous interagissez avec notre site',
    required: false,
  },
  {
    id: 'marketing',
    name: 'Marketing',
    description:
      'Cookies utilisés pour vous proposer des publicités pertinentes',
    required: false,
  },
];

function loadPreferences(): Record<string, boolean> {
  if (typeof window === 'undefined') {
    return { necessary: true, analytics: true, marketing: true };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return { necessary: true, analytics: true, marketing: true };
}

function savePreferences(prefs: Record<string, boolean>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  window.dispatchEvent(
    new CustomEvent('cookie-preferences-updated', { detail: prefs }),
  );
}

/* ─────────────────────────────────────────────────── */

interface CookiePreferencesProps {
  open: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

export default function CookiePreferences({
  open,
  onClose,
  onSaved,
}: CookiePreferencesProps) {
  // Initialise from localStorage once on mount; re-mounts each time the
  // parent conditionally renders this component.
  const [prefs, setPrefs] = useState<Record<string, boolean>>(loadPreferences);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const toggle = useCallback((id: string) => {
    setPrefs((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleSave = () => {
    savePreferences(prefs);
    onSaved?.();
    onClose();
  };

  const handleAcceptAll = () => {
    const all: Record<string, boolean> = {};
    CATEGORIES.forEach((c) => (all[c.id] = true));
    setPrefs(all);
    savePreferences(all);
    onSaved?.();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* ── Backdrop (mobile: full blur, desktop: subtle) ── */}
          <motion.div
            className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm lg:bg-black/20 lg:backdrop-blur-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden
          />

          {/* ── Panel ── */}
          <motion.div
            className={
              'fixed z-[71]' +
              /* mobile: full-screen overlay */
              ' inset-x-0 bottom-0 top-0 flex flex-col' +
              /* desktop: slide-in from right */
              ' lg:inset-y-0 lg:right-0 lg:top-0 lg:w-full lg:max-w-md lg:flex-none'
            }
            initial={{ y: '100%', x: '100%' }}
            animate={{ y: 0, x: 0 }}
            exit={{ y: '100%', x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            <div className="glass-card relative flex h-full flex-col overflow-y-auto rounded-none border-l-[3px] border-l-gold lg:rounded-l-2xl">
              {/* ── Header ── */}
              <div className="flex items-center justify-between border-b border-gold/10 px-6 py-5">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-foreground">
                    Préférences de cookies
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Gérez vos préférences de confidentialité
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground/60 transition-colors hover:bg-gold/10 hover:text-gold"
                  aria-label="Fermer les préférences"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* ── Categories ── */}
              <div className="flex-1 space-y-5 px-6 py-6">
                {CATEGORIES.map((cat) => {
                  const checked = prefs[cat.id] ?? !cat.required;
                  return (
                    <div
                      key={cat.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        cat.required
                          ? 'border-gold/5 bg-gold/[0.02] opacity-60'
                          : 'border-border/40 bg-white/40 hover:border-gold/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground">
                            {cat.name}
                            {cat.required && (
                              <span className="ml-2 inline-block rounded-sm bg-gold/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gold">
                                Toujours actif
                              </span>
                            )}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {cat.description}
                          </p>
                        </div>
                        <Switch
                          checked={checked}
                          onCheckedChange={() => {
                            if (!cat.required) toggle(cat.id);
                          }}
                          disabled={cat.required}
                          className="shrink-0 data-[state=checked]:bg-gold"
                          aria-label={`${cat.name}: ${checked ? 'activé' : 'désactivé'}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ── Footer buttons ── */}
              <div className="space-y-3 border-t border-gold/10 px-6 py-5">
                <button
                  onClick={handleSave}
                  className="w-full rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-gold-light hover:shadow-[0_4px_20px_rgba(181,137,46,0.2)]"
                >
                  Enregistrer les préférences
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="w-full rounded-lg border border-gold/30 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-gold hover:bg-gold/5"
                >
                  Tout accepter
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
