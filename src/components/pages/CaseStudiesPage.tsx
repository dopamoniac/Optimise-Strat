'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Shield } from 'lucide-react';
import { CASE_STUDIES } from '@/lib/constants';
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

interface CaseStudyCardProps {
  caseStudy: (typeof CASE_STUDIES)[number];
  index: number;
}

function CaseStudyCard({ caseStudy, index }: CaseStudyCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border rounded-xl overflow-hidden card-gold-glow"
    >
      {/* Header */}
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <span className="inline-flex items-center gap-1.5 bg-gold-muted/40 text-gold text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
            <Shield className="w-3 h-3" />
            Cas anonymisé
          </span>
          <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">
            {caseStudy.category}
          </span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-3">
          {caseStudy.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
          {caseStudy.summary}
        </p>

        {/* Toggle button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-6 inline-flex items-center gap-2 text-gold text-sm font-medium hover:gap-3 transition-all duration-300"
        >
          <span>{isExpanded ? 'Voir moins' : 'Voir le détail de la mission'}</span>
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
              <div className="p-6 sm:p-8 space-y-6">
                {/* Initial Situation */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                    Situation initiale
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {caseStudy.initialSituation}
                  </p>
                </div>

                {/* Objective */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                    Objectif
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {caseStudy.objective}
                  </p>
                </div>

                {/* Strategy */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                    Stratégie mise en œuvre
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {caseStudy.strategy}
                  </p>
                </div>

                {/* Structure Implemented */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                    Structure mise en place
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {caseStudy.structureImplemented}
                  </p>
                </div>

                {/* Result */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                    Résultat
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {caseStudy.result}
                  </p>
                </div>

                {/* Compliance Note */}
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

  return (
    <main className="min-h-screen">
      <PageHero
        title="Études de cas"
        subtitle="Exemples de missions réalisées"
      />

      {/* Case Studies */}
      <section className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {CASE_STUDIES.map((caseStudy, index) => (
            <CaseStudyCard
              key={caseStudy.slug}
              caseStudy={caseStudy}
              index={index}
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
              Votre situation est unique
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Ces études de cas sont anonymisées. Chaque mission est
              personnalisée. Discutons de votre projet lors d&apos;un premier
              échange confidentiel.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep"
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
