'use client';

import { useRef, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  Building2,
  Search,
  Clock,
  ArrowRight,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { useRouter } from '@/lib/router';
import { GoldParticles } from '@/components/ui/GoldParticles';
import HeroEnhancedOverlay from './HeroEnhancedOverlay';
import { staggerContainer, fadeIn, fadeUp } from './sections';

export default function HeroSection() {
  const { navigate } = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const circleY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const heroCards = [
    { icon: Search, title: 'Audit stratégique', desc: 'Diagnostic complet de votre situation' },
    { icon: Building2, title: 'Architecture sur mesure', desc: 'Structuration juridique et fiscale' },
    { icon: Clock, title: 'Suivi 24 mois', desc: 'Accompagnement long terme' },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-ivory">
      {/* Noise texture overlay */}
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Subtle radial vignette overlay (ivory center → slightly darker ivory edges) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(11, 11, 11, 0.04) 80%, rgba(11, 11, 11, 0.08) 100%)',
        }}
      />

      {/* Very subtle grid pattern overlay (CSS only) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #B5892E 0px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, #B5892E 0px, transparent 1px, transparent 80px)',
        }}
      />

      {/* Gold floating particles */}
      <GoldParticles />

      {/* Mouse-following gold light orbs (desktop only) */}
      <HeroEnhancedOverlay />

      {/* Abstract gold horizontal lines */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-[20%] h-px w-full bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        <div className="absolute left-0 top-[40%] h-px w-full bg-gradient-to-r from-transparent via-gold/8 to-transparent" />
        <div className="absolute left-0 top-[60%] h-px w-full bg-gradient-to-r from-transparent via-gold/6 to-transparent" />
        <div className="absolute left-0 top-[80%] h-px w-full bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
      </div>

      {/* Animated gold circle motif with parallax */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ y: circleY }}
      >
        <svg
          width="700"
          height="700"
          viewBox="0 0 700 700"
          fill="none"
          className="h-[400px] w-[400px] opacity-[0.15] md:h-[600px] md:w-[600px] lg:h-[700px] lg:w-[700px]"
          style={{ animation: 'gold-ring-rotate 60s linear infinite' }}
        >
          <circle cx="350" cy="350" r="340" stroke="#B5892E" strokeWidth="0.5" />
          <circle cx="350" cy="350" r="280" stroke="#B5892E" strokeWidth="0.5" strokeDasharray="8 12" />
          <circle cx="350" cy="350" r="220" stroke="#D6B76A" strokeWidth="0.5" />
          <circle cx="350" cy="350" r="160" stroke="#B5892E" strokeWidth="0.3" strokeDasharray="4 8" />
          <circle cx="350" cy="350" r="100" stroke="#D6B76A" strokeWidth="0.5" />
          {/* Brand motif: horizontal gold line through the center */}
          <line x1="0" y1="350" x2="700" y2="350" stroke="#B5892E" strokeWidth="0.5" opacity="0.25" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            {/* Overline with shimmer */}
            <motion.p
              variants={fadeIn}
              custom={0}
              className="gold-shimmer mb-6 inline-block rounded-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-gold"
            >
              OPTIMISE Strategy
            </motion.p>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-serif text-4xl font-light leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Structures intelligentes
              <br />
              <span className="text-gold-gradient">pour entrepreneurs</span>
              <br />
              ambitieux.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
            >
              OPTIMISE Strategy conçoit des architectures juridiques, fiscales et
              stratégiques sur mesure pour optimiser légalement votre fiscalité,
              sécuriser votre activité et accompagner votre croissance en France
              comme à l&apos;international.
            </motion.p>

            {/* CTA Buttons with vertical gold divider — slightly larger with more prominent shadows */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-0"
            >
              <button
                onClick={() => navigate('contact')}
                className="btn-sweep btn-ripple inline-flex items-center gap-2.5 rounded-lg bg-gold px-10 py-[18px] text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-[0_8px_30px_rgba(181,137,46,0.25)] shadow-lg shadow-gold/10"
              >
                Réserver un audit stratégique
                <ArrowRight className="h-4 w-4" />
              </button>
              {/* Thin vertical gold line separator */}
              <div className="hidden h-8 w-px bg-gold/30 sm:block sm:mx-5" />
              <button
                onClick={() => navigate('methode')}
                className="inline-flex items-center gap-2.5 rounded-lg border border-gold/40 bg-charcoal px-10 py-[18px] text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-graphite hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] shadow-lg shadow-charcoal/10"
              >
                Découvrir notre méthode
                <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Premium mini cards with gold left border */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="absolute bottom-8 left-1/2 z-20 w-full max-w-3xl -translate-x-1/2 px-4 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {heroCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={fadeUp}
                  custom={i + 4}
                  className="card-gold-glow flex items-center gap-4 rounded-xl border border-border/30 border-l-2 border-l-gold/60 bg-white/80 p-5 shadow-sm backdrop-blur-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                    <Icon className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {card.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{card.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Scroll indicator — animated bouncing chevron with "Découvrir" text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 sm:hidden"
        >
          <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-muted-foreground/60">
            Découvrir
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-muted-foreground/40" strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
