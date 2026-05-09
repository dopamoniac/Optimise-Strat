'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Search, FileText, Settings, TrendingUp } from 'lucide-react';
import { staggerContainer, fadeUp, SectionHeader } from './sections';

// ───────────────────────────────────────────────────────────
// Process Steps Data
// ───────────────────────────────────────────────────────────
const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Prise de contact',
    description:
      "Premier échange téléphonique pour comprendre vos besoins",
    Icon: Phone,
  },
  {
    step: 2,
    title: 'Audit stratégique',
    description:
      'Analyse approfondie de votre situation juridique et fiscale',
    Icon: Search,
  },
  {
    step: 3,
    title: "Plan d'action",
    description:
      "Élaboration d'une stratégie personnalisée et sur mesure",
    Icon: FileText,
  },
  {
    step: 4,
    title: 'Mise en œuvre',
    description:
      "Accompagnement dans l'implémentation de la structure optimale",
    Icon: Settings,
  },
  {
    step: 5,
    title: 'Suivi continu',
    description:
      'Pilotage sur 24 mois avec ajustements stratégiques',
    Icon: TrendingUp,
  },
];

// ───────────────────────────────────────────────────────────
// Desktop Step Card
// ───────────────────────────────────────────────────────────
function DesktopTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref} className="relative hidden lg:block">
      {/* Gold connecting line */}
      <div className="absolute left-0 right-0 top-[2.5rem] z-0">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-full origin-left bg-gradient-to-r from-gold/20 via-gold/60 to-gold/20"
        />
      </div>

      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="relative z-10 grid grid-cols-5 gap-6"
      >
        {PROCESS_STEPS.map(({ step, title, description, Icon }) => (
          <motion.div
            key={step}
            variants={fadeUp}
            custom={step}
            className="group flex flex-col items-center text-center"
          >
            {/* Numbered circle with icon */}
            <div className="relative mb-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/20 bg-white shadow-sm transition-all duration-500 group-hover:border-gold/50 group-hover:shadow-[0_0_24px_rgba(181,137,46,0.12)] dark:bg-graphite dark:border-gold/15">
                <Icon
                  className="h-7 w-7 text-gold transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.5}
                />
              </div>
              {/* Step number badge */}
              <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-bold text-white shadow-md">
                {step}
              </span>
            </div>

            {/* Card */}
            <div className="card-luxury card-hover-lift w-full rounded-lg bg-white p-5 transition-all dark:bg-graphite">
              <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>

            {/* Connector dot below card (except last) */}
            {step < PROCESS_STEPS.length && (
              <div className="step-connector-dot mt-4" />
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Mobile Step Cards
// ───────────────────────────────────────────────────────────
function MobileTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} className="lg:hidden">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="flex flex-col gap-4"
      >
        {PROCESS_STEPS.map(({ step, title, description, Icon }) => (
          <motion.div
            key={step}
            variants={fadeUp}
            custom={step}
            className="accent-bar-animated card-luxury card-hover-lift ml-3 rounded-lg bg-white p-5 pl-7 transition-all dark:bg-graphite"
          >
            <div className="flex items-start gap-4">
              {/* Step number + icon */}
              <div className="flex flex-shrink-0 flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/20 bg-gold/5">
                  <Icon
                    className="h-5 w-5 text-gold"
                    strokeWidth={1.5}
                  />
                </div>
                <span className="text-gold-gradient text-xl font-bold">
                  {String(step).padStart(2, '0')}
                </span>
              </div>

              {/* Text content */}
              <div className="flex-1">
                <h3 className="mb-1.5 font-serif text-lg font-semibold text-foreground">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// ProcessStepsSection
// ───────────────────────────────────────────────────────────
export default function ProcessStepsSection() {
  return (
    <section
      id="processus"
      className="bg-gradient-gold-subtle pattern-dots relative overflow-hidden py-24 sm:py-28"
    >
      {/* Decorative top-right circle */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold/5" />
      {/* Decorative bottom-left circle */}
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full border border-gold/5" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          label="Notre méthode"
          title="Un processus éprouvé en 5 étapes"
        />

        <DesktopTimeline />
        <MobileTimeline />
      </div>
    </section>
  );
}
