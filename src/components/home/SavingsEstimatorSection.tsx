'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, ArrowRight, Building2, TrendingDown, ChevronDown, Sparkles } from 'lucide-react';
import { SectionHeader } from './sections';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

// ───────────────────────────────────────────────────────────
// Data
// ───────────────────────────────────────────────────────────

const REVENUE_RANGES = [
  { value: '0-50', label: 'Moins de 50 K€', min: 0, max: 50 },
  { value: '50-100', label: '50 K€ — 100 K€', min: 50, max: 100 },
  { value: '100-250', label: '100 K€ — 250 K€', min: 100, max: 250 },
  { value: '250-500', label: '250 K€ — 500 K€', min: 250, max: 500 },
  { value: '500-1m', label: '500 K€ — 1 M€', min: 500, max: 1000 },
  { value: '1m+', label: 'Plus de 1 M€', min: 1000, max: 5000 },
];

const STRUCTURE_TYPES = [
  { id: 'auto-entrepreneur', label: 'Auto-entrepreneur' },
  { id: 'eurl', label: 'EURL' },
  { id: 'sarl', label: 'SARL' },
  { id: 'sasu', label: 'SASU' },
  { id: 'sas', label: 'SAS' },
  { id: 'holding', label: 'Holding + Filiales' },
];

// Savings estimation matrix [structure][revenueIndex] → { current, optimized, label }
// current = approximate total tax + social charges as % of revenue
// optimized = estimated rate after structuring optimization
const SAVINGS_MATRIX: Record<string, { current: number; optimized: number }[]> = {
  'auto-entrepreneur': [
    { current: 22, optimized: 15 },
    { current: 25, optimized: 16 },
    { current: 32, optimized: 20 },
    { current: 38, optimized: 24 },
    { current: 45, optimized: 28 },
    { current: 50, optimized: 30 },
  ],
  eurl: [
    { current: 35, optimized: 25 },
    { current: 38, optimized: 27 },
    { current: 42, optimized: 29 },
    { current: 45, optimized: 31 },
    { current: 48, optimized: 33 },
    { current: 50, optimized: 35 },
  ],
  sarl: [
    { current: 36, optimized: 26 },
    { current: 40, optimized: 28 },
    { current: 44, optimized: 30 },
    { current: 47, optimized: 32 },
    { current: 49, optimized: 34 },
    { current: 52, optimized: 36 },
  ],
  sasu: [
    { current: 40, optimized: 30 },
    { current: 43, optimized: 32 },
    { current: 46, optimized: 33 },
    { current: 48, optimized: 34 },
    { current: 50, optimized: 35 },
    { current: 52, optimized: 36 },
  ],
  sas: [
    { current: 38, optimized: 28 },
    { current: 42, optimized: 30 },
    { current: 45, optimized: 32 },
    { current: 48, optimized: 34 },
    { current: 50, optimized: 35 },
    { current: 52, optimized: 37 },
  ],
  holding: [
    { current: 44, optimized: 26 },
    { current: 47, optimized: 27 },
    { current: 50, optimized: 28 },
    { current: 52, optimized: 29 },
    { current: 54, optimized: 30 },
    { current: 56, optimized: 32 },
  ],
};

const STRUCTURE_DESCRIPTIONS: Record<string, string> = {
  'auto-entrepreneur': 'Régime micro-social simplifié',
  eurl: 'SARL à associé unique',
  sarl: 'Société à responsabilité limitée',
  sasu: 'SAS à actionnaire unique',
  sas: 'Société par actions simplifiée',
  holding: 'Structure de holding avec filiales',
};

// ───────────────────────────────────────────────────────────
// Sub-components
// ───────────────────────────────────────────────────────────

function AnimatedBar({
  label,
  percentage,
  color,
  delay = 0,
}: {
  label: string;
  percentage: number;
  color: 'current' | 'optimized';
  delay?: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.1em] text-foreground/60">
          {label}
        </span>
        <span
          className={`font-serif text-lg font-light ${
            color === 'current'
              ? 'text-foreground/70'
              : 'text-gold-gradient'
          }`}
        >
          {percentage}%
        </span>
      </div>
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-border/30">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            duration: 1,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay,
          }}
          className={`absolute inset-y-0 left-0 rounded-full ${
            color === 'current'
              ? 'bg-gradient-to-r from-foreground/30 to-foreground/50'
              : 'bg-gradient-to-r from-gold/80 via-gold to-gold-light'
          }`}
        />
      </div>
    </div>
  );
}

function SavingsRing({
  savingsPercent,
  isVisible,
}: {
  savingsPercent: number;
  isVisible: boolean;
}) {
  // SVG circle circumference calculations
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (savingsPercent / 100) * circumference * 1.5; // Scale for visual impact (max ~66% savings shown ~full)

  return (
    <div className="relative flex items-center justify-center">
      <svg className="h-36 w-36 -rotate-90 md:h-44 md:w-44" viewBox="0 0 128 128">
        {/* Background track */}
        <circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-border/20"
        />
        {/* Decorative outer ring */}
        <circle
          cx="64"
          cy="64"
          r={radius + 8}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="text-gold/15"
        />
        {/* Progress arc */}
        <motion.circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke="url(#goldGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={isVisible ? { strokeDashoffset } : { strokeDashoffset: circumference }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B5892E" />
            <stop offset="50%" stopColor="#D4A843" />
            <stop offset="100%" stopColor="#E9C878" />
          </linearGradient>
        </defs>
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-gold-gradient font-serif text-3xl font-light md:text-4xl"
        >
          {savingsPercent}%
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground/50"
        >
          d&apos;économies
        </motion.span>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Main Component
// ───────────────────────────────────────────────────────────

export default function SavingsEstimatorSection() {
  const navigate = useRouter().navigate;
  const [selectedRevenue, setSelectedRevenue] = useState(REVENUE_RANGES[2].value);
  const [selectedStructure, setSelectedStructure] = useState(STRUCTURE_TYPES[2].id);
  const [showResults, setShowResults] = useState(false);

  const revenueIndex = REVENUE_RANGES.findIndex(r => r.value === selectedRevenue);
  const selectedRevenueData = REVENUE_RANGES[revenueIndex];
  const selectedStructureLabel = STRUCTURE_TYPES.find(s => s.id === selectedStructure)?.label ?? '';

  const savingsData = useMemo(() => {
    const matrix = SAVINGS_MATRIX[selectedStructure];
    if (!matrix || revenueIndex === -1) return { current: 40, optimized: 30, savings: 10 };
    const data = matrix[revenueIndex];
    const savings = data.current - data.optimized;
    return { ...data, savings };
  }, [selectedStructure, revenueIndex]);

  // Estimated savings in €
  const estimatedSavingsMin = Math.round(
    (selectedRevenueData.min / 100) * savingsData.savings
  );
  const estimatedSavingsMax = Math.round(
    (selectedRevenueData.max / 100) * savingsData.savings
  );

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(amount * 1000);

  const handleCalculate = () => {
    setShowResults(true);
  };

  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Top-right gold circle */}
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-gold/[0.06]" />
        <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-gold/[0.04]" />
        {/* Bottom-left gold circle */}
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full border border-gold/[0.06]" />
        {/* Subtle gold dot grid */}
        <svg
          className="absolute right-[15%] top-[20%] opacity-[0.04]"
          width="60"
          height="60"
          viewBox="0 0 60 60"
        >
          <pattern id="dotGrid" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#B5892E" />
          </pattern>
          <rect width="60" height="60" fill="url(#dotGrid)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Simulateur"
          title="Estimez vos économies fiscales"
        />

        <p className="mx-auto mb-16 max-w-2xl text-center text-sm leading-relaxed text-foreground/60">
          Découvrez en quelques clics le potentiel d&apos;optimisation fiscale
          adapté à votre situation. Cette estimation est indicative et ne remplace
          pas un audit stratégique personnalisé.
        </p>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* ── LEFT COLUMN: Inputs ── */}
          <RevealOnScroll direction="left" delay={0.1}>
            <div className="card-luxury rounded-2xl border border-border/40 bg-card p-8 shadow-sm md:p-10">
              {/* Card header */}
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10">
                  <Calculator className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-foreground">
                    Votre situation
                  </h3>
                  <p className="text-xs text-foreground/50">
                    Remplissez les champs ci-dessous
                  </p>
                </div>
              </div>

              {/* Revenue Range Selector */}
              <div className="mb-8">
                <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.15em] text-foreground/70">
                  Chiffre d&apos;affaires annuel (CA)
                </label>
                <div className="relative">
                  <select
                    value={selectedRevenue}
                    onChange={(e) => {
                      setSelectedRevenue(e.target.value);
                      setShowResults(false);
                    }}
                    className="w-full appearance-none rounded-lg border border-border/50 bg-background px-4 py-3.5 pr-10 text-sm text-foreground transition-all duration-200 hover:border-gold/30 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/10"
                  >
                    {REVENUE_RANGES.map((range) => (
                      <option key={range.value} value={range.value}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                </div>
              </div>

              {/* Structure Type Selector */}
              <div className="mb-10">
                <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.15em] text-foreground/70">
                  Structure actuelle
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {STRUCTURE_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setSelectedStructure(type.id);
                        setShowResults(false);
                      }}
                      className={`group relative rounded-lg border px-3 py-3 text-left text-sm transition-all duration-200 ${
                        selectedStructure === type.id
                          ? 'border-gold/50 bg-gold/[0.07] text-foreground shadow-[0_0_12px_rgba(181,137,46,0.08)]'
                          : 'border-border/40 bg-background text-foreground/70 hover:border-gold/25 hover:text-foreground'
                      }`}
                    >
                      {selectedStructure === type.id && (
                        <motion.div
                          layoutId="structure-indicator"
                          className="absolute inset-0 rounded-lg border border-gold/30"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10 block text-sm font-medium">
                        {type.label}
                      </span>
                      <span className="relative z-10 mt-0.5 block text-[10px] leading-tight text-foreground/40">
                        {STRUCTURE_DESCRIPTIONS[type.id]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculate Button */}
              <button
                onClick={handleCalculate}
                className="btn-sweep btn-ripple group relative w-full overflow-hidden rounded-lg bg-charcoal px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:shadow-lg hover:shadow-gold/10"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold-light transition-transform duration-300 group-hover:rotate-12" />
                  Calculer mes économies
                </span>
              </button>

              {/* Disclaimer */}
              <p className="mt-4 text-center text-[10px] leading-relaxed text-foreground/35">
                * Estimation indicative basée sur des données moyennes. Un audit personnalisé
                est nécessaire pour une évaluation précise.
              </p>
            </div>
          </RevealOnScroll>

          {/* ── RIGHT COLUMN: Results ── */}
          <RevealOnScroll direction="right" delay={0.2}>
            <div className="card-luxury flex min-h-[480px] flex-col justify-between rounded-2xl border border-border/40 bg-card p-8 shadow-sm md:p-10">
              <AnimatePresence mode="wait">
                {!showResults ? (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-full flex-col items-center justify-center text-center"
                  >
                    {/* Placeholder visual */}
                    <div className="relative mb-6 flex items-center justify-center">
                      <div className="h-28 w-28 rounded-full border border-dashed border-gold/20" />
                      <div className="absolute h-20 w-20 rounded-full border border-dashed border-gold/15" />
                      <Building2 className="h-8 w-8 text-gold/30" />
                    </div>
                    <p className="font-serif text-lg font-light text-foreground/40">
                      Configurez votre profil
                    </p>
                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-foreground/25">
                      Sélectionnez votre chiffre d&apos;affaires et votre structure
                      pour découvrir votre potentiel d&apos;économie.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    {/* Results header */}
                    <div className="mb-8 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10">
                        <TrendingDown className="h-5 w-5 text-gold" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-medium text-foreground">
                          Votre potentiel d&apos;optimisation
                        </h3>
                        <p className="text-xs text-foreground/50">
                          {selectedRevenueData.label} · {selectedStructureLabel}
                        </p>
                      </div>
                    </div>

                    {/* Savings Ring */}
                    <div className="mb-8 flex justify-center">
                      <SavingsRing
                        savingsPercent={savingsData.savings}
                        isVisible={showResults}
                      />
                    </div>

                    {/* Bar comparison */}
                    <div className="mb-6 space-y-5">
                      <AnimatedBar
                        label="Taux actuel estimé"
                        percentage={savingsData.current}
                        color="current"
                        delay={0.3}
                      />
                      <AnimatedBar
                        label="Taux optimisé estimé"
                        percentage={savingsData.optimized}
                        color="optimized"
                        delay={0.5}
                      />
                    </div>

                    {/* Savings summary */}
                    <div className="rounded-xl border border-gold/15 bg-gold/[0.03] p-5">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/15">
                          <Sparkles className="h-4 w-4 text-gold" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground/60">
                            Économies estimées
                          </p>
                          <p className="mt-1 font-serif text-2xl font-light text-gold-gradient md:text-3xl">
                            {formatCurrency(estimatedSavingsMin)}
                            {' — '}
                            {formatCurrency(estimatedSavingsMax)}
                          </p>
                          <p className="mt-1 text-[11px] text-foreground/40">
                            par an, en fonction de votre CA réel
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* CTA — always visible */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <button
                  onClick={() => navigate('contact')}
                  className="btn-sweep btn-ripple group relative w-full overflow-hidden rounded-lg border border-gold/30 bg-gold/5 px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-foreground transition-all duration-300 hover:border-gold/50 hover:bg-gold/10 hover:shadow-lg hover:shadow-gold/5"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Réserver un audit stratégique
                    <ArrowRight className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </button>
                <p className="mt-3 text-center text-[10px] leading-relaxed text-foreground/35">
                  Audit confidentiel · Réponse sous 24h · Sans engagement
                </p>
              </motion.div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Bottom note */}
        <RevealOnScroll delay={0.3}>
          <div className="mx-auto mt-12 flex max-w-2xl items-start gap-3 rounded-xl border border-border/20 bg-background/50 px-6 py-4">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold/50" />
            <p className="text-[11px] leading-relaxed text-foreground/40">
              <span className="font-semibold text-foreground/55">Note importante :</span> Les chiffres
              présentés sont des estimations indicatives basées sur des données moyennes du marché.
              Le montant réel des économies dépend de nombreux facteurs propres à votre situation
              (nature des revenus, charges déductibles, régime fiscal, etc.). Seul un audit
              stratégique personnalisé permet d&apos;obtenir une évaluation précise et conforme à la
              réglementation en vigueur.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
