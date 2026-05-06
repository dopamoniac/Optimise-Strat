'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { METHODOLOGY_STEPS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { staggerContainer, fadeUp, AnimatedSection, SectionHeader } from './sections';

export default function MethodPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  const previewSteps = METHODOLOGY_STEPS.slice(0, 5);

  return (
    <section id="methode" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Notre méthode"
          title="Une approche structurée pour des résultats concrets"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="relative mx-auto max-w-3xl"
        >
          {/* Vertical gold line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent md:left-[27px]" />

          <div className="space-y-12">
            {previewSteps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                custom={i}
                className="relative flex gap-6 md:gap-8"
              >
                {/* Connecting dots on the vertical line between steps */}
                {i < previewSteps.length - 1 && (
                  <div className="absolute bottom-[-28px] left-[23px] flex flex-col items-center gap-3 md:left-[27px]">
                    <div className="h-1.5 w-1.5 rounded-full bg-gold/30" />
                    <div className="h-1.5 w-1.5 rounded-full bg-gold/20" />
                  </div>
                )}

                {/* Step number circle with gold background */}
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10 md:h-14 md:w-14 ${
                    i === 0 ? 'subtle-pulse-gold bg-gold' : ''
                  }`}
                >
                  <span
                    className={`font-serif text-lg font-semibold md:text-xl ${
                      i === 0 ? 'text-charcoal' : 'text-gold'
                    }`}
                  >
                    {step.number}
                  </span>
                </div>
                {/* Content */}
                <div className="pt-1 md:pt-2">
                  <h3 className="font-serif text-xl font-medium text-foreground md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <AnimatedSection delay={1} className="mt-16 text-center">
          <button
            onClick={() => navigate('#methode')}
            className="btn-sweep inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-charcoal px-8 py-4 text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-graphite"
          >
            Découvrir notre méthode complète
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
