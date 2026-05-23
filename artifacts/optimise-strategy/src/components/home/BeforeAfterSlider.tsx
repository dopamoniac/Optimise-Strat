'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GripVertical, TrendingDown, Sparkles, Zap, Clock } from 'lucide-react';
import { SectionHeader } from './sections';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

// ───────────────────────────────────────────────────────────
// Data
// ───────────────────────────────────────────────────────────

const BEFORE_ITEMS = [
  { label: 'Impôt sur les sociétés', value: '25%' },
  { label: 'Dividendes', value: '30%' },
  { label: 'Charges sociales', value: '45%' },
  { label: 'Taxe sur la valeur ajoutée', value: '20%' },
  { label: 'Contribution économique territoriale', value: '18%' },
  { label: 'Cotisations dirigeant', value: '52%' },
];

const AFTER_ITEMS = [
  { label: 'Impôt sur les sociétés', value: '15%' },
  { label: 'Dividendes', value: '15%' },
  { label: 'Charges sociales', value: '25%' },
  { label: 'Taxe sur la valeur ajoutée', value: '20%' },
  { label: 'Contribution économique territoriale', value: '8%' },
  { label: 'Cotisations dirigeant', value: '30%' },
];

const STATS_CARDS = [
  {
    icon: TrendingDown,
    value: "-40%",
    label: "d'impôts en moyenne",
    detail: 'Jusqu\'à -40% d\'impôts',
  },
  {
    icon: Sparkles,
    value: '+15%',
    label: 'de rentabilité',
    detail: '+15% de rentabilité',
  },
  {
    icon: Clock,
    value: '30',
    label: 'jours de mise en place',
    detail: 'Structure optimisée en 30 jours',
  },
];

// ───────────────────────────────────────────────────────────
// Sub-components
// ───────────────────────────────────────────────────────────

function SliderItem({ item, variant }: { item: typeof BEFORE_ITEMS[number]; variant: 'before' | 'after' }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/5 py-3.5 last:border-b-0">
      <span className="text-sm text-white/60">{item.label}</span>
      <span
        className={`font-serif text-lg font-light ${
          variant === 'before' ? 'text-red-400/90' : 'text-gold-light'
        }`}
      >
        {item.value}
      </span>
    </div>
  );
}

function StatCard({ icon: Icon, value, label, delay }: {
  icon: React.ElementType;
  value: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="card-luxury flex flex-col items-center rounded-xl border border-border/40 bg-card p-6 text-center shadow-sm sm:p-8"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold/10">
        <Icon className="h-5 w-5 text-gold" />
      </div>
      <span className="counter-glow font-serif text-3xl font-light text-gold-gradient sm:text-4xl">
        {value}
      </span>
      <span className="mt-2 text-sm text-muted-foreground">{label}</span>
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────
// Main Component
// ───────────────────────────────────────────────────────────

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      isDragging.current = true;
      updatePosition(e.clientX);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [updatePosition]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current) return;
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  // Prevent text selection while dragging
  useEffect(() => {
    const prevent = (e: Event) => {
      if (isDragging.current) e.preventDefault();
    };
    document.addEventListener('selectstart', prevent);
    return () => document.removeEventListener('selectstart', prevent);
  }, []);

  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Résultats concrets"
          title="Avant / Après optimisation"
        />

        <p className="mx-auto mb-14 max-w-2xl text-center text-sm leading-relaxed text-foreground/60">
          Découvrez l&apos;impact concret de nos stratégies d&apos;optimisation sur votre
          charge fiscale globale. Faites glisser le curseur pour comparer.
        </p>

        {/* ── Before / After Slider ── */}
        <RevealOnScroll delay={0.1}>
          <div className="mx-auto max-w-4xl">
            {/* Slider container */}
            <div
              ref={containerRef}
              className="relative overflow-hidden rounded-2xl border border-border/30 shadow-lg"
              style={{ touchAction: 'none' }}
            >
              {/* BEFORE side — full width, right portion clipped by the overlay */}
              <div className="relative w-full rounded-2xl bg-gradient-to-br from-charcoal to-deep-black p-8 md:p-10">
                <div className="absolute inset-0 bg-gradient-to-r from-red-950/20 to-transparent pointer-events-none" />

                {/* AVANT label */}
                <div className="relative z-10 mb-6 flex items-center gap-3">
                  <span className="rounded-md bg-red-500/20 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-red-400">
                    Avant
                  </span>
                  <span className="text-xs text-white/30">Situation actuelle</span>
                </div>

                {/* Before items — clipped from right */}
                <div
                  className="relative z-10 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  {BEFORE_ITEMS.map((item) => (
                    <SliderItem key={item.label} item={item} variant="before" />
                  ))}
                </div>
              </div>

              {/* AFTER side — full width, left portion clipped by overlay */}
              <div className="absolute inset-0 rounded-2xl from-charcoal via-charcoal to-deep-black p-8 md:p-10 bg-[#211818]">
                <div className="absolute inset-0 bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />

                {/* APRÈS label */}
                <div className="relative z-10 mb-6 flex items-center gap-3">
                  <span className="rounded-md bg-gold/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-gold-light">                                                                                                          </span>
                  <span className="text-xs text-white/30 text-center">Après optimisation</span>
                </div>

                {/* After items — clipped from left */}
                <div
                  className="relative z-10 overflow-hidden"
                  style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
                >
                  {AFTER_ITEMS.map((item) => (
                    <SliderItem key={item.label} item={item} variant="after" />
                  ))}
                </div>
              </div>

              {/* Draggable divider */}
              <div
                className="absolute top-0 bottom-0 z-30 w-12 -translate-x-1/2 cursor-grab active:cursor-grabbing"
                style={{ left: `${sliderPos}%` }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                role="slider"
                aria-label="Glisser pour comparer avant et après optimisation"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(sliderPos)}
                tabIndex={0}
              >
                {/* Gold divider line */}
                <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold to-transparent" />
                {/* Center handle */}
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-charcoal shadow-lg shadow-gold/20 transition-shadow duration-200 hover:shadow-xl hover:shadow-gold/30">
                  <GripVertical className="h-5 w-5 text-gold-light" />
                </div>
              </div>
            </div>

            {/* Hint text */}
            <p className="mt-4 text-center text-xs text-foreground/30">
              <Zap className="mr-1 inline-block h-3 w-3 text-gold/50" />
              Faites glisser le curseur pour comparer
            </p>
          </div>
        </RevealOnScroll>

        {/* ── Stats Cards ── */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {STATS_CARDS.map((stat, i) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              delay={0.2 + i * 0.1}
            />
          ))}
        </div>

        {/* Bottom disclaimer */}
        <RevealOnScroll delay={0.4}>
          <div className="mx-auto mt-12 flex max-w-2xl items-start gap-3 rounded-xl border border-border/20 bg-background/50 px-6 py-4">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold/50" />
            <p className="text-[11px] leading-relaxed text-foreground/40">
              <span className="font-semibold text-foreground/55">Note :</span> Les taux affichés
              sont des exemples indicatifs basés sur des cas réels. Votre situation personnelle
              peut varier. Un audit personnalisé est nécessaire pour une évaluation précise.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
