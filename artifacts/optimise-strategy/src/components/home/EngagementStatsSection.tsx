'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  TrendingUp,
  Heart,
  Clock,
  Euro,
  Globe,
  Headphones,
} from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

// ───────────────────────────────────────────────────────────
// Data
// ───────────────────────────────────────────────────────────

const STATS = [
  {
    icon: TrendingUp,
    value: 500,
    suffix: '+',
    label: 'Clients accompagnés',
  },
  {
    icon: Heart,
    value: 98,
    suffix: '%',
    label: 'Taux de satisfaction',
  },
  {
    icon: Clock,
    value: 15,
    suffix: '+',
    label: "Ans d'expertise",
  },
  {
    icon: Euro,
    value: 40,
    suffix: 'M€',
    label: "D'économies réalisées",
  },
  {
    icon: Globe,
    value: 8,
    suffix: '',
    label: 'Pays couverts',
  },
  {
    icon: Headphones,
    value: 24,
    suffix: '/7',
    label: 'Suivi disponible',
    isSpecial: true,
  },
] as const;

// ───────────────────────────────────────────────────────────
// Counter animation hook (local — avoids import from sections.tsx for self-containment)
// ───────────────────────────────────────────────────────────

function useAnimatedCounter(end: number, duration = 2, shouldStart = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;
    const startTime = performance.now();

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // Ease-out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }, [end, duration, shouldStart]);

  return count;
}

// ───────────────────────────────────────────────────────────
// Stat Card
// ───────────────────────────────────────────────────────────

function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  delay,
  isSpecial = false,
}: {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  delay: number;
  isSpecial?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const count = useAnimatedCounter(value, 2, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="glass-card-dark card-hover-lift rounded-xl p-6 text-center"
    >
      {/* Icon circle */}
      <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/20 bg-gold/10">
        <Icon className="h-5 w-5 text-gold" />
      </div>

      {/* Counter */}
      <span className="counter-glow font-serif text-3xl font-light text-gold-gradient sm:text-4xl">
        {isSpecial ? (
          <>{value}{suffix}</>
        ) : (
          <>{count}{suffix}</>
        )}
      </span>

      {/* Label */}
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────
// Main Component
// ───────────────────────────────────────────────────────────

export default function EngagementStatsSection() {
  return (
    <section className="bg-charcoal noise-dark relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <RevealOnScroll>
          <div className="mb-16 text-center">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Notre engagement
            </span>
            <h2 className="heading-glow inline-block font-serif text-3xl font-light leading-tight md:text-4xl lg:text-5xl text-[#b8922a] text-center">
              Ils nous font confiance
            </h2>
            <div className="mx-auto mt-6 h-px w-16 bg-gold/30" />
          </div>
        </RevealOnScroll>

        {/* Stats grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {STATS.map((stat, i) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={0.1 + i * 0.08}
              isSpecial={'isSpecial' in stat ? stat.isSpecial : false}
            />
          ))}
        </div>

        {/* Decorative bottom accent */}
        <RevealOnScroll delay={0.6}>
          <div className="mt-16 flex flex-col items-center gap-4">
            <div className="editorial-divider w-full max-w-md">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/20">
                Chiffres actualisés en 2024
              </span>
            </div>
          </div>
        </RevealOnScroll>
      </div>
      {/* Decorative corner accents */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-gold/[0.04]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full border border-gold/[0.04]" />
    </section>
  );
}
