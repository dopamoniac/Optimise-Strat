'use client';

import { useState } from 'react';
import { motion, AnimatePresence , type Variants} from 'framer-motion';
import {
  ChevronDown,
  ArrowRight,
  Shield,
  Target,
  Zap,
  Trophy,
  ClipboardList,
} from 'lucide-react';
import { CASE_STUDIES } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { LuxurySectionDivider } from '@/components/ui/LuxurySectionDivider';

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

const TIMELINE_ICONS = [ClipboardList, Target, Zap, Trophy];

function FeaturedCaseStudy({
  caseStudy,
}: {
  caseStudy: (typeof CASE_STUDIES)[number];
}) {
  const timelineItems = [
    { label: 'Situation initiale', text: caseStudy.initialSituation },
    { label: 'Objectif', text: caseStudy.objective },
    { label: 'Stratégie', text: caseStudy.strategy },
    { label: 'Résultat', text: caseStudy.result },
  ];

  return (
    <motion.div
      variants={fadeInUp}
      className="relative bg-card border border-border rounded-xl overflow-hidden card-luxury card-hover-lift"
    >
      {/* Gold accent line at top */}
      <div className="h-1 bg-gradient-to-r from-gold via-gold-light to-gold" />

      <div className="p-8 sm:p-10 lg:p-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-2 border-l-2 border-gold pl-3">
            <Shield className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gold">
              Cas anonymisé — Étude principale
            </span>
          </div>
          <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit">
            {caseStudy.category}
          </span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-foreground mb-3">
          {caseStudy.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-[15px] max-w-3xl">
          {caseStudy.summary}
        </p>

        {/* Timeline */}
        <div className="mt-10 relative">
          {/* Vertical line */}
          <div className="absolute left-[15px] top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent hidden sm:block" />

          <div className="space-y-8 sm:space-y-10">
            {timelineItems.map((item, idx) => {
              const IconComp = TIMELINE_ICONS[idx] || ClipboardList;
              return (
                <motion.div
                  key={idx}
                  variants={fadeIn}
                  className="flex items-start gap-5 sm:gap-6"
                >
                  {/* Timeline dot */}
                  <div className="flex-shrink-0 w-[31px] h-[31px] rounded-full bg-gold/10 border-2 border-gold/30 flex items-center justify-center relative z-10 hidden sm:flex">
                    <IconComp className="w-3.5 h-3.5 text-gold" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs uppercase tracking-wider text-gold font-semibold">
                        {item.label}
                      </span>
                      <span className="text-gold/30 text-xs">—</span>
                      <span className="text-xs text-muted-foreground/50">
                        Étape {idx + 1}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-[15px] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Structure */}
        <div className="mt-8 bg-gold-muted/20 border border-gold/15 rounded-lg p-5">
          <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
            Structure mise en place
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {caseStudy.structureImplemented}
          </p>
        </div>

        {/* Compliance */}
        <div className="mt-6 bg-gold-muted/20 border border-gold/15 rounded-lg p-4">
          <div className="flex items-start gap-2">
            <Shield className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {caseStudy.complianceNote}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface CaseStudyCardProps {
  caseStudy: (typeof CASE_STUDIES)[number];
  index: number;
}

function CaseStudyCard({ caseStudy, index }: CaseStudyCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      variants={fadeInUp}
      className="bg-card border border-border rounded-xl overflow-hidden card-luxury card-hover-lift card-gold-border"
    >
      {/* Header */}
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <span className="inline-flex items-center gap-1.5 border-l-2 border-gold pl-2 text-gold text-xs font-semibold uppercase tracking-wider">
            <Shield className="w-3 h-3" />
            Cas anonymisé
          </span>
          <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full whitespace-nowrap">
            {caseStudy.category}
          </span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-3">
          {caseStudy.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm sm:text-[15px] mb-4">
          {caseStudy.summary}
        </p>

        {/* Preview details */}
        <div className="bg-gold-muted/15 rounded-lg p-4 mb-5 space-y-2">
          <div>
            <span className="text-xs uppercase tracking-wider text-gold/70 font-semibold">Situation</span>
            <p className="text-sm text-muted-foreground leading-relaxed mt-1 line-clamp-2">
              {caseStudy.initialSituation}
            </p>
          </div>
        </div>

        {/* Toggle button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-2 text-gold text-sm font-medium hover:gap-3 transition-all duration-300"
        >
          <span>{isExpanded ? 'Voir moins' : 'Découvrir le détail'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Expandable Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-border bg-gold-muted/10">
              <div className="p-6 sm:p-8 space-y-5">
                {[
                  { label: 'Objectif', text: caseStudy.objective },
                  { label: 'Stratégie mise en œuvre', text: caseStudy.strategy },
                  { label: 'Structure mise en place', text: caseStudy.structureImplemented },
                  { label: 'Résultat', text: caseStudy.result },
                ].map((section, sIdx) => (
                  <div key={sIdx}>
                    <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                      {section.label}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {section.text}
                    </p>
                  </div>
                ))}

                <div className="bg-gold-muted/30 border border-gold/15 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {caseStudy.complianceNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function CaseStudiesPage() {
  const { navigate } = useRouter();
  const featured = CASE_STUDIES[0];
  const others = CASE_STUDIES.slice(1);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-[#0F0F0F]"
        style={{ minHeight: 'clamp(300px, 40vw, 540px)' }}
      >
        {/* Hero image — full bleed, object-cover, focal point on the group */}
        <picture>
          <source srcSet="/images/etudes-hero.webp" type="image/webp" />
          <img
            src="/images/etudes-hero.png"
            alt=""
            aria-hidden="true"
            width={1920}
            height={640}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: '60% center', display: 'block' }}
            draggable={false}
          />
        </picture>

        {/* Dark overlay — left heavier for text area, right reveals image */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(15,15,15,0.65) 0%, rgba(15,15,15,0.38) 42%, rgba(15,15,15,0.65) 78%, rgba(15,15,15,0.90) 100%)',
          }}
        />
        {/* Subtle gold glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 55%, rgba(184,146,42,0.05) 0%, transparent 70%)' }}
        />

        {/* Text */}
        <div
          className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-14 sm:py-24"
          style={{ minHeight: 'inherit' }}
        >
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <div className="mb-8 sm:mb-10 flex items-center justify-center gap-4">
              <div className="h-px w-10" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.55))' }} />
              <span className="text-[10px] sm:text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] text-gold">Études de cas</span>
              <div className="h-px w-10" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.55))' }} />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-extralight tracking-tight leading-[1.06] text-[#EDE8DF]">
              Études de cas
            </h1>
            <div className="mx-auto mt-6" style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, rgba(184,146,42,0.7), transparent)' }} />
            <p className="mt-5 text-sm font-light leading-[1.9] max-w-xl mx-auto" style={{ color: 'rgba(237,232,223,0.55)' }}>
              Exemples de missions réalisées pour nos clients
            </p>
          </motion.div>
        </div>
      </section>
      {/* Featured Case Study */}
      <section className="py-8 sm:py-12 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <FeaturedCaseStudy caseStudy={featured} />
          </motion.div>
          {/* pattern-dots overlay */}
          <div className="pattern-dots absolute inset-0 pointer-events-none" aria-hidden="true" />
        </div>
      </section>
      <LuxurySectionDivider />
      {/* Other Case Studies */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {others.map((caseStudy, index) => (
              <CaseStudyCard
                key={caseStudy.slug}
                caseStudy={caseStudy}
                index={index}
              />
            ))}
          </motion.div>
          </RevealOnScroll>
        </div>
      </section>
      <LuxurySectionDivider />
      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="relative text-center glass-card rounded-xl p-10 sm:p-14 overflow-hidden card-hover-lift noise-overlay bg-[#000000] border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a] border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px]"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
              Votre situation est unique
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Ces études de cas sont anonymisées. Chaque mission est
              personnalisée. Discutons de votre projet lors d&apos;un premier
              échange confidentiel.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep btn-ripple btn-gold-glow"
            >
              Prendre rendez-vous
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
