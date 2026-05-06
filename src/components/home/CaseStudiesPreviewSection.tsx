'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { staggerContainer, fadeUp, AnimatedSection, SectionHeader } from './sections';

export default function CaseStudiesPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  return (
    <section id="etudes-de-cas" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Nos missions"
          title="Exemples de missions réalisées"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {CASE_STUDIES.map((cs, i) => (
            <motion.div
              key={cs.slug}
              variants={fadeUp}
              custom={i}
              className="card-gold-glow group relative flex flex-col overflow-hidden rounded-xl border border-border/60 bg-white transition-all duration-300 hover:-translate-y-1 md:flex-row md:flex-col lg:flex-col"
            >
              {/* Gold accent line */}
              <div className="h-1 w-full bg-gradient-to-r from-gold/60 via-gold to-gold/60" />

              {/* Abstract watermark number */}
              <span className="pointer-events-none absolute -right-4 -top-2 font-serif text-[120px] font-bold leading-none text-gold/[0.04] select-none">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="relative flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 border-l-2 border-l-gold pl-2.5 text-xs font-semibold text-gold">
                    Cas anonymisé
                  </span>
                  <span className="rounded-md bg-charcoal/5 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {cs.category}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-medium leading-snug text-foreground">
                  {cs.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {cs.summary}
                </p>
                <div className="mt-5 border-t border-border/40 pt-4">
                  <button
                    onClick={() => navigate('#etudes-de-cas')}
                    className="animated-underline inline-flex items-center gap-1 text-sm font-medium text-gold transition-colors hover:text-gold-light"
                  >
                    Lire le détail
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatedSection delay={1} className="mt-12 text-center">
          <button
            onClick={() => navigate('#etudes-de-cas')}
            className="btn-sweep inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-charcoal px-8 py-4 text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-graphite"
          >
            Voir toutes les études de cas
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
