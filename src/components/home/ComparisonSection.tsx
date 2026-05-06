'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { staggerContainer, fadeUp, SectionHeader } from './sections';

const COMPARISON_OPTIMISE = [
  'Partenaire stratégique, pas simple prestataire',
  'Vision fiscale + juridique + business transversale',
  'Accompagnement long terme (24 mois minimum)',
  'Conformité prioritaire, pas offshore par défaut',
  'Architecture cohérente et évolutive',
  'Un seul interlocuteur dédié',
];

const COMPARISON_CLASSIC = [
  'Prestataire de formalités',
  'Vision cloisonnée (fiscaliste, juriste, comptable)',
  'Mission ponctuelle',
  'Solutions génériques ou offshore standard',
  'Structure figée',
  'Multiples interlocuteurs',
];

export default function ComparisonSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Notre différence"
          title="Pourquoi OPTIMISE Strategy"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* OPTIMISE Strategy column */}
          <motion.div
            variants={fadeUp}
            custom={0}
            className="rounded-xl border border-gold/20 bg-gradient-gold-subtle p-6 md:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15">
                <Check className="h-5 w-5 text-gold" />
              </div>
              <h3 className="font-serif text-lg font-medium text-foreground">
                OPTIMISE Strategy
              </h3>
            </div>
            <ul className="space-y-4">
              {COMPARISON_OPTIMISE.map((item, i) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  custom={i + 1}
                  className="flex items-start gap-3"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-sm leading-relaxed text-foreground/80">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Classic approach column */}
          <motion.div
            variants={fadeUp}
            custom={0}
            className="rounded-xl border border-border/40 bg-muted/50 p-6 md:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <X className="h-5 w-5 text-muted-foreground/60" />
              </div>
              <h3 className="font-serif text-lg font-medium text-muted-foreground">
                Approche classique
              </h3>
            </div>
            <ul className="space-y-4">
              {COMPARISON_CLASSIC.map((item, i) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  custom={i + 1}
                  className="flex items-start gap-3"
                >
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40" />
                  <span className="text-sm leading-relaxed text-muted-foreground/60">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
