'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { staggerContainer, fadeUp, AnimatedSection, SectionHeader } from './sections';

const TESTIMONIALS = [
  {
    quote: "OPTIMISE Strategy a complètement réorganisé notre structure fiscale et juridique. Le gain d'efficacité est considérable.",
    context: "Entrepreneur du secteur technologique, structuration holding + SAS",
    rating: 5,
  },
  {
    quote: "Un accompagnement sur mesure qui a permis de sécuriser notre développement international. Chaque décision était argumentée et conforme.",
    context: "PDG d'entreprise e-commerce, déploiement en 3 juridictions",
    rating: 5,
  },
  {
    quote: "La vision transversale d'OPTIMISE Strategy fait toute la différence. Pas de solution générique, que des architectures réfléchies.",
    context: "Fondateur d'un groupe immobilier",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const { navigate } = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Decorative gold elements in the background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #B5892E 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        {/* Decorative gold circles */}
        <div className="absolute left-[10%] top-[20%] h-40 w-40 rounded-full border border-gold/[0.04]" />
        <div className="absolute right-[15%] bottom-[15%] h-56 w-56 rounded-full border border-gold/[0.03]" />
        <div className="absolute left-[60%] top-[10%] h-20 w-20 rounded-full border border-gold/[0.05]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Témoignages"
          title="Ils nous font confiance"
        />

        {/* Decorative marquee of trust dots */}
        <div className="mb-14 flex items-center justify-center gap-3 overflow-hidden">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-2 w-2 rounded-full bg-gold/25"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
          <div className="mx-2 h-px w-12 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/30">
            <Star className="h-3 w-3 text-gold/60" />
          </div>
          <div className="mx-2 h-px w-12 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={`end-${i}`}
              className="h-2 w-2 rounded-full bg-gold/25"
              style={{ animationDelay: `${(i + 7) * 0.15}s` }}
            />
          ))}
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              className="card-gold-glow group relative flex flex-col overflow-hidden rounded-xl border border-gold/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 md:p-8"
            >
              {/* Subtle gold glow on hover */}
              <div
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  boxShadow: 'inset 0 0 60px rgba(181, 137, 46, 0.04)',
                }}
              />

              {/* Gold accent line at top */}
              <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

              <div className="relative flex flex-1 flex-col">
                {/* Star rating */}
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-gold text-gold"
                    />
                  ))}
                </div>

                {/* Quote in italic serif */}
                <blockquote className="flex-1">
                  <p className="font-serif text-base leading-relaxed italic text-foreground/80 md:text-lg">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </blockquote>

                {/* Separator */}
                <div className="my-5 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

                {/* Context */}
                <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
                  {testimonial.context}
                </p>

                {/* Anonymous label with gold left border */}
                <div className="border-l-2 border-l-gold/60 pl-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold/80">
                    Client anonymisé
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Centered CTA */}
        <AnimatedSection delay={1} className="mt-14 text-center">
          <button
            onClick={() => navigate('contact')}
            className="btn-sweep btn-ripple inline-flex items-center gap-2 rounded-lg bg-gold px-8 py-4 text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg"
          >
            Prenez rendez-vous
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
