'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, X, Trophy, ArrowRight } from 'lucide-react';
import { staggerContainer, fadeUp, SectionHeader } from './sections';
import { useRouter } from '@/lib/router';

const COMPARISON_DATA = [
  {
    criterion: 'Relation client',
    optimise: 'Partenaire stratégique, pas simple prestataire',
    classic: 'Prestataire de formalités',
  },
  {
    criterion: 'Vision',
    optimise: 'Fiscale + juridique + business transversale',
    classic: 'Cloisonnée (fiscaliste, juriste, comptable)',
  },
  {
    criterion: 'Durée d\'accompagnement',
    optimise: 'Long terme (24 mois minimum)',
    classic: 'Mission ponctuelle',
  },
  {
    criterion: 'Approche',
    optimise: 'Conformité prioritaire, pas offshore par défaut',
    classic: 'Solutions génériques ou offshore standard',
  },
  {
    criterion: 'Évolutivité',
    optimise: 'Architecture cohérente et évolutive',
    classic: 'Structure figée',
  },
  {
    criterion: 'Interlocuteur',
    optimise: 'Un seul interlocuteur dédié',
    classic: 'Multiples interlocuteurs',
  },
];

export default function ComparisonSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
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
          className="mx-auto max-w-4xl"
        >
          {/* ── Visual comparison table ── */}
          <motion.div
            variants={fadeUp}
            custom={0}
            className="card-luxury overflow-hidden rounded-xl border border-border/40 bg-card"
          >
            {/* ── Desktop table (sm+) ── */}
            <div className="hidden sm:block">
              {/* Table header */}
              <div className="table-header-gold grid grid-cols-[1.5fr_2fr_2fr]">
                <div className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                  Critère
                </div>
                <div className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-[0.15em] text-gold text-center flex items-center justify-center gap-2">
                  <Trophy className="w-3.5 h-3.5" />
                  OPTIMISE Strategy
                </div>
                <div className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground/60 text-center">
                  Approche classique
                </div>
              </div>
              {COMPARISON_DATA.map((row, i) => (
                <motion.div
                  key={row.criterion}
                  variants={fadeUp}
                  custom={i + 1}
                  className={`grid grid-cols-[1.5fr_2fr_2fr] border-b border-border/20 transition-colors duration-300 hover:bg-gold/[0.02] ${
                    i % 2 === 0 ? 'bg-muted/20' : 'bg-card'
                  }`}
                >
                  <div className="p-4 sm:p-5 text-sm font-medium text-foreground/90 flex items-center">
                    {row.criterion}
                  </div>
                  <div className="p-4 sm:p-5 text-sm text-foreground/80 text-center flex items-center justify-center gap-2.5">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/10">
                      <Check className="h-3.5 w-3.5 text-gold" strokeWidth={2.5} />
                    </div>
                    <span className="text-left">{row.optimise}</span>
                  </div>
                  <div className="p-4 sm:p-5 text-sm text-muted-foreground/60 text-center flex items-center justify-center gap-2.5">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted">
                      <X className="h-3.5 w-3.5 text-muted-foreground/40" strokeWidth={2.5} />
                    </div>
                    <span className="text-left">{row.classic}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* ── Mobile cards (< sm) ── */}
            <div className="sm:hidden">
              {/* Header */}
              <div className="table-header-gold flex items-center gap-2 px-4 py-3">
                <Trophy className="w-3.5 h-3.5 text-gold" />
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">OPTIMISE vs Approche classique</span>
              </div>
              {COMPARISON_DATA.map((row, i) => (
                <motion.div
                  key={row.criterion}
                  variants={fadeUp}
                  custom={i + 1}
                  className={`border-b border-border/20 p-4 ${i % 2 === 0 ? 'bg-muted/20' : 'bg-card'}`}
                >
                  <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {row.criterion}
                  </p>
                  <div className="flex items-start gap-2.5 mb-2">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/10">
                      <Check className="h-3 w-3 text-gold" strokeWidth={2.5} />
                    </div>
                    <span className="text-sm text-foreground/85 leading-snug">{row.optimise}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted">
                      <X className="h-3 w-3 text-muted-foreground/40" strokeWidth={2.5} />
                    </div>
                    <span className="text-sm text-muted-foreground/60 leading-snug">{row.classic}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Table footer summary */}
            <motion.div
              variants={fadeUp}
              custom={7}
              className="p-5 sm:p-6 bg-gradient-gold-subtle"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15">
                    <Trophy className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Une différence mesurable
                    </p>
                    <p className="text-xs text-muted-foreground font-light">
                      Chaque critère compte pour votre réussite
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => navigate('contact')}
                  className="btn-sweep btn-ripple btn-gold-glow bg-gold text-white px-6 py-2.5 rounded-sm text-sm font-medium transition-all duration-300 flex items-center gap-2 click-scale"
                >
                  <span>Réserver un audit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Bottom counter highlight ── */}
          <motion.div
            variants={fadeUp}
            custom={8}
            className="mt-10 grid grid-cols-3 gap-4 text-center"
          >
            {[
              { value: '6/6', label: 'Critères avantage' },
              { value: '24', label: 'Mois d\'accompagnement' },
              { value: '12', label: 'Juridictions' },
            ].map((stat) => (
              <div key={stat.label} className="card-luxury rounded-lg p-4 border border-border/30">
                <p className="font-serif text-2xl text-gold counter-glow font-light">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground font-light">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
