'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { METHODOLOGY_STEPS } from '@/lib/constants';
import { useRouter } from '@/lib/router';

function PageHero({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative py-24 sm:py-32 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gold-muted/40 to-transparent pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-foreground tracking-tight">
            {title}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            {subtitle}
          </p>
          <div className="mt-8 mx-auto w-24 h-px bg-gold" />
        </motion.div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
  isLast,
}: {
  step: (typeof METHODOLOGY_STEPS)[number];
  index: number;
  isLast: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
      className="relative"
    >
      <div className="flex gap-6 sm:gap-8">
        {/* Timeline line + number */}
        <div className="flex flex-col items-center flex-shrink-0">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-gold/30 bg-card flex items-center justify-center">
            <span className="font-serif text-xl sm:text-2xl font-light text-gold">
              {step.number}
            </span>
          </div>
          {!isLast && (
            <div className="w-px flex-1 min-h-[40px] bg-gradient-to-b from-gold/30 to-gold/10" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 pb-12">
          <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-3">
            {step.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed text-base">
            {step.description}
          </p>

          {/* Expandable details */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-4 inline-flex items-center gap-2 text-gold text-sm font-medium hover:gap-3 transition-all duration-300"
          >
            <span>{isExpanded ? 'Voir moins' : 'Voir les détails'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <ul className="mt-3 space-y-2">
                  {step.details.map((detail, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center gap-3 text-muted-foreground text-sm"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-light flex-shrink-0" />
                      {detail}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function MethodologyPage() {
  const { navigate } = useRouter();

  return (
    <main className="min-h-screen">
      <PageHero
        title="Notre méthode"
        subtitle="Une méthode claire pour des structures complexes"
      />

      {/* Process Steps */}
      <section className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {METHODOLOGY_STEPS.map((step, index) => (
            <StepCard
              key={step.number}
              step={step}
              index={index}
              isLast={index === METHODOLOGY_STEPS.length - 1}
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="text-center bg-card border border-border rounded-xl p-10 sm:p-14"
          >
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
              Prêt à structurer votre projet ?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Chaque étape de notre méthode est adaptée à votre situation. Un
              premier audit permet de définir la stratégie optimale.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep"
            >
              Réserver un audit stratégique
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
