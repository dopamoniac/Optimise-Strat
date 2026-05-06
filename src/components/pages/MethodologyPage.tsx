'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { METHODOLOGY_STEPS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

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
      {/* Gold decorative circles */}
      <div className="absolute -top-16 -left-16 w-40 h-40 rounded-full border border-gold/10 hidden lg:block" />
      <div className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full border border-gold/[0.07] hidden lg:block" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h1 className="gradient-text-hover font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-balance">
            {title}
          </h1>
          <div className="mt-6 mx-auto w-24 h-px bg-gold" />
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed text-pretty">
            {subtitle}
          </p>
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
          {/* Larger gold circle with number */}
          <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full border-2 border-gold/30 bg-gold-muted/20 flex items-center justify-center relative group-hover:border-gold/50 transition-all duration-300">
            <span className="font-serif text-2xl sm:text-[28px] font-semibold text-gold">
              {step.number}
            </span>
          </div>
          {!isLast && (
            <div className="w-[2px] flex-1 min-h-[48px] relative overflow-hidden">
              {/* Gold line */}
              <div className="absolute inset-0 bg-gradient-to-b from-gold/30 via-gold/20 to-gold/10" />
              {/* Animated dot traveling down */}
              <motion.div
                initial={{ top: '0%', opacity: 0 }}
                whileInView={{ top: '100%', opacity: [0, 1, 1, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: index * 0.3 + 0.5, ease: 'linear' }}
                className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gold"
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 pb-12">
          <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
            {step.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed text-base font-light">
            {step.description}
          </p>

          {/* Expandable details */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-4 inline-flex items-center gap-2 text-gold text-sm font-medium hover:gap-3 transition-all duration-300 animated-underline"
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
                <ul className="mt-3 space-y-2.5">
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

      {/* Process Steps — Visual timeline */}
      <section className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
          {METHODOLOGY_STEPS.map((step, index) => (
            <StepCard
              key={step.number}
              step={step}
              index={index}
              isLast={index === METHODOLOGY_STEPS.length - 1}
            />
          ))}
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== ENGAGEMENT SECTION ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="border border-gold/20 rounded-sm p-8 sm:p-12 relative overflow-hidden"
          >
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full border border-gold/10" />
            <div className="absolute -bottom-8 -left-8 w-16 h-16 rounded-full border border-gold/[0.07]" />
            {/* Gold accent line at top */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />

            <motion.div variants={fadeUpVariants} custom={0} className="text-center mb-8">
              <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
                Notre engagement
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
                Un accompagnement durable et rigoureux
              </h2>
              <div className="w-12 h-[1px] mx-auto bg-gradient-to-r from-transparent via-gold to-transparent" />
            </motion.div>

            <motion.div variants={fadeUpVariants} custom={1} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </div>
                <div>
                  <p className="text-foreground text-sm font-medium mb-1">Conformité garantie</p>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    Chaque architecture est conçue dans le strict respect du cadre légal applicable.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </div>
                <div>
                  <p className="text-foreground text-sm font-medium mb-1">Interlocuteur unique</p>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    Un consultant dédié qui coordonne l&apos;ensemble de votre dossier.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </div>
                <div>
                  <p className="text-foreground text-sm font-medium mb-1">24 mois minimum</p>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    Un engagement de long terme pour assurer la pérennité de votre structure.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </div>
                <div>
                  <p className="text-foreground text-sm font-medium mb-1">Transparence totale</p>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    Reporting régulier et communication claire à chaque étape.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUpVariants} custom={2} className="border-l-2 border-gold pl-6 py-2">
              <p className="text-muted-foreground text-sm leading-relaxed italic font-light">
                &ldquo;Notre méthode a fait ses preuves auprès de plus de 500 entrepreneurs. Elle est
                conçue pour s&apos;adapter à chaque situation tout en maintenant le plus haut niveau
                d&apos;exigence.&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-3">
                <div className="w-6 h-[1px] bg-gold" />
                <p className="text-gold text-xs font-medium tracking-wide">
                  OPTIMISE Strategy
                </p>
              </div>
            </motion.div>
          </motion.div>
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
            className="text-center bg-card border border-border rounded-sm p-10 sm:p-14 relative overflow-hidden"
          >
            {/* Decorative circles */}
            <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full border border-gold/10" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full border border-gold/[0.07]" />
            <div className="relative">
              <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
                Prochaine étape
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
                Prêt à structurer votre projet ?
              </h2>
              <div className="w-12 h-[1px] mx-auto mb-6 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed font-light">
                Chaque étape de notre méthode est adaptée à votre situation. Un
                premier audit permet de définir la stratégie optimale.
              </p>
              <button
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-3 bg-charcoal hover:bg-graphite text-white px-8 py-3.5 rounded-sm text-sm font-medium transition-all duration-300 btn-sweep group"
              >
                Réserver un audit stratégique
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

/** Local animation variant for engagement section */
const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};
