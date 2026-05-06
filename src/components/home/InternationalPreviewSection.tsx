'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ChevronDown, ArrowRight } from 'lucide-react';
import { JURISDICTIONS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { staggerContainer, fadeUp, AnimatedSection, SectionHeader } from './sections';

export default function InternationalPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const featuredJurisdictions = [
    JURISDICTIONS.find((j) => j.slug === 'france')!,
    JURISDICTIONS.find((j) => j.slug === 'luxembourg')!,
    JURISDICTIONS.find((j) => j.slug === 'dubai')!,
    JURISDICTIONS.find((j) => j.slug === 'royaume-uni')!,
    JURISDICTIONS.find((j) => j.slug === 'singapour')!,
    JURISDICTIONS.find((j) => j.slug === 'estonie')!,
  ].filter(Boolean);

  return (
    <section
      id="international"
      className="relative overflow-hidden bg-charcoal py-24 md:py-32"
    >
      {/* Decorative map-like CSS elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(181,137,46,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(181,137,46,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Decorative circles */}
        <div className="absolute left-[15%] top-[20%] h-32 w-32 rounded-full border border-gold/5" />
        <div className="absolute left-[55%] top-[30%] h-48 w-48 rounded-full border border-gold/5" />
        <div className="absolute left-[35%] top-[60%] h-24 w-24 rounded-full border border-gold/5" />
        <div className="absolute left-[75%] top-[50%] h-36 w-36 rounded-full border border-gold/5" />
        {/* Connection lines */}
        <svg
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="20%"
            y1="25%"
            x2="55%"
            y2="35%"
            stroke="#B5892E"
            strokeWidth="0.5"
            opacity="0.08"
          />
          <line
            x1="55%"
            y1="35%"
            x2="80%"
            y2="55%"
            stroke="#B5892E"
            strokeWidth="0.5"
            opacity="0.08"
          />
          <line
            x1="40%"
            y1="65%"
            x2="20%"
            y2="25%"
            stroke="#B5892E"
            strokeWidth="0.5"
            opacity="0.08"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="International"
          title="Une présence stratégique à travers le monde"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuredJurisdictions.map((jurisdiction, i) => {
            const isExpanded = expandedSlug === jurisdiction.slug;
            return (
              <motion.div
                key={jurisdiction.slug}
                variants={fadeUp}
                custom={i}
                className="card-gold-glow group relative rounded-xl border border-gold/15 bg-graphite/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-graphite/80"
              >
                {/* Hover glow overlay */}
                <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: 'inset 0 0 40px rgba(181, 137, 46, 0.05)' }} />

                <div className="relative">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-4xl leading-none">
                      {jurisdiction.flag}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-white">
                        {jurisdiction.name}
                      </h3>
                      <span className="text-xs text-gold/60">
                        {jurisdiction.region}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-white/60">
                    {jurisdiction.strategicUse.slice(0, 120)}
                    {!isExpanded && '...'}
                  </p>

                  {/* Expandable section */}
                  <div className={`expand-content ${isExpanded ? 'expanded' : ''}`}>
                    <div>
                      <div className="mt-3 space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold/70">
                          Avantages clés
                        </p>
                        <ul className="space-y-1">
                          {jurisdiction.advantages.slice(0, 3).map((adv) => (
                            <li
                              key={adv}
                              className="flex items-start gap-2 text-sm text-white/50"
                            >
                              <Check className="mt-0.5 h-3 w-3 shrink-0 text-gold/60" />
                              <span>{adv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      setExpandedSlug(isExpanded ? null : jurisdiction.slug)
                    }
                    className="animated-underline mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold/80 transition-colors hover:text-gold"
                  >
                    {isExpanded ? 'Voir moins' : 'En savoir plus'}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <AnimatedSection delay={1} className="mt-12 text-center">
          <button
            onClick={() => navigate('#international')}
            className="btn-sweep inline-flex items-center gap-2 rounded-lg border border-gold/30 px-8 py-4 text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-gold/10"
          >
            Voir toutes les juridictions
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
