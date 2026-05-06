'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Award } from 'lucide-react';
import { OFFERS } from '@/lib/constants';
import { staggerContainer, fadeUp, SectionHeader } from './sections';

export default function OffersPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="offres" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Nos offres"
          title="Des formules adaptées à vos besoins"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {OFFERS.map((offer, i) => (
            <motion.div
              key={offer.slug}
              variants={fadeUp}
              custom={i}
              className={`card-gold-glow group relative flex flex-col overflow-hidden rounded-xl border bg-ivory/50 transition-all duration-300 hover:-translate-y-1 ${
                offer.featured
                  ? 'border-gold/30 shadow-lg ring-1 ring-gold/20 md:-mt-2 md:mb-[-1rem]'
                  : 'border-border/60 hover:border-gold/20'
              }`}
            >
              {/* Featured: gold gradient background at top */}
              {offer.featured && (
                <div className="relative h-20 bg-gradient-to-br from-gold via-gold-light to-gold">
                  {/* Recommended ribbon */}
                  <div className="absolute -left-1 top-4 flex items-center">
                    <div className="flex items-center rounded-r-md bg-gold px-3 py-1 text-xs font-bold text-charcoal shadow-sm">
                      <Award className="mr-1 h-3 w-3" />
                      Recommandé
                    </div>
                  </div>
                </div>
              )}

              {/* Regular accent line for non-featured */}
              {!offer.featured && (
                <div className="h-1 w-full bg-gradient-to-r from-gold/30 via-gold/60 to-gold/30" />
              )}

              <div className="flex flex-1 flex-col p-6">
                {!offer.featured && offer.slug === 'pack-premium' && (
                  <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-md bg-gold px-2.5 py-1 text-xs font-semibold text-charcoal">
                    <Award className="h-3 w-3" />
                    Recommandé
                  </span>
                )}
                <span className="text-xs font-semibold uppercase tracking-wider text-gold/70">
                  {offer.subtitle}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-foreground">
                  {offer.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {offer.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {offer.includes.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-foreground/70"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/10">
                        <Check className="h-2.5 w-2.5 text-gold" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                  {offer.includes.length > 4 && (
                    <li className="text-xs text-muted-foreground">
                      +{offer.includes.length - 4} autres prestations
                    </li>
                  )}
                </ul>
                <p className="mt-5 border-t border-border/40 pt-4 text-center text-sm font-medium text-gold">
                  Sur devis après audit
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
