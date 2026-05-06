'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { staggerContainer, fadeUp, useCounter, TRUST_MODULES, SectionHeader } from './sections';

export default function TrustCredibilitySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Subtle background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-beige/20 via-transparent to-beige/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Pourquoi nous choisir"
          title="Les fondements de notre approche"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TRUST_MODULES.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <TrustModuleCard
                key={mod.title}
                mod={mod}
                Icon={Icon}
                index={i}
                isInView={isInView}
              />
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function TrustModuleCard({
  mod,
  Icon,
  index,
  isInView,
}: {
  mod: (typeof TRUST_MODULES)[0];
  Icon: React.ElementType;
  index: number;
  isInView: boolean;
}) {
  const displayedCount = useCounter(index + 1, 1.2, isInView);

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="card-gold-glow group relative overflow-hidden rounded-xl border border-border/60 bg-white p-6 transition-all duration-300 hover:-translate-y-1 md:p-8"
    >
      {/* Gold accent line on top - animated width */}
      <div className="trust-accent-line absolute left-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold" />

      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
          <Icon className="h-5 w-5 text-gold" />
        </div>
        <span className="font-serif text-2xl font-light text-gold/30">
          {String(displayedCount).padStart(2, '0')}
        </span>
      </div>
      <h3 className="font-serif text-lg font-medium text-foreground">
        {mod.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {mod.description}
      </p>
    </motion.div>
  );
}
