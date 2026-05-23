'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Award, ArrowRight } from 'lucide-react';
import { OFFERS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { staggerContainer, fadeUp, SectionHeader } from './sections';

export default function OffersPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  return (
    <section id="offres" className="relative bg-background py-24 md:py-32 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
          {OFFERS.map((offer, i) => {
            const isFeatured = offer.featured;
            const isRecommended = offer.slug === 'pack-premium' && !offer.featured;

            return (
              <motion.div
                key={offer.slug}
                variants={fadeUp}
                custom={i}
                className={`premium-card-tilt card-gold-glow card-hover-lift card-luxury group relative flex flex-col overflow-hidden rounded-xl bg-ivory/50 ${
                  isFeatured
                    ? 'border-gold/30 shadow-lg ring-1 ring-gold/20 md:-mt-2 md:mb-[-1rem] subtle-pulse-gold'
                    : 'border-border/60 hover:border-gold/20'
                }`}
              >
                {/* Featured: gold gradient background at top */}
                {isFeatured && (
                  <div className="relative h-20 bg-gradient-to-br from-gold via-gold-light to-gold">
                    {/* Recommended ribbon */}
                    <div className="absolute -left-1 top-4 flex items-center">
                      <div className="badge-gold flex items-center rounded-r-md bg-gold px-3 py-1 text-xs font-bold text-charcoal shadow-sm">
                        <Award className="mr-1 h-3 w-3" />
                        Recommandé
                      </div>
                    </div>
                  </div>
                )}
                {/* Regular accent line for non-featured */}
                {!isFeatured && (
                  <div className="gradient-border relative h-1 w-full bg-gradient-to-r from-gold/30 via-gold/60 to-gold/30" />
                )}
                <div className="relative flex flex-1 flex-col p-6 border-t-[1px] border-r-[1px] border-b-[1px] border-l-[1px] border-t-[#dab563] border-r-[#dab563] border-b-[#dab563] border-l-[#dab563] bg-[#e3e3e3]">
                  {/* "Most Popular" badge for recommended non-featured */}
                  {isRecommended && (
                    <div className="absolute -top-3 right-6 z-10">
                      <span className="badge-gold flex items-center gap-1 bg-gradient-to-r from-gold to-gold-light text-white px-3 py-1 text-xs font-bold shadow-md">
                        <Award className="h-3 w-3" />
                        Recommandé
                      </span>
                    </div>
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
                  <ul className="mt-4 space-y-2.5">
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

                  <div className="mt-5 border-t border-border/40 pt-5">
                    <p className="text-center text-sm font-medium text-gold mb-4">
                      Sur devis après audit
                    </p>
                    <button
                      onClick={() => navigate('contact')}
                      className="btn-sweep btn-ripple btn-gold-glow w-full bg-charcoal hover:bg-graphite text-white h-10 rounded-sm text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 click-scale"
                    >
                      <span>Demander un devis</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
