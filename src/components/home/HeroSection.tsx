'use client';

import { useRef } from 'react';
import Image from 'next/image';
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
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const heroCards = [
    { icon: Search, title: 'Audit stratégique', desc: 'Diagnostic complet de votre situation' },
    { icon: Building2, title: 'Architecture sur mesure', desc: 'Structuration juridique et fiscale' },
    { icon: Clock, title: 'Suivi 24 mois', desc: 'Accompagnement long terme' },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-charcoal">
      {/* Hero Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: imageY }}
      >
        <Image
          src="/images/hero-bg.png"
          alt="OPTIMISE Strategy - Cabinet de conseil stratégique"
          fill
          priority
          quality={85}
          className="object-cover object-center"
        />
        {/* Subtle overlay gradient for text readability - shows more of the image */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-charcoal/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-charcoal/40" />
        {/* Bottom fade for cards area */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-charcoal to-transparent" />
      </motion.div>

      {/* Gold floating particles */}
      <GoldParticles />

      {/* Mouse-following gold light orbs (desktop only) */}
      <HeroEnhancedOverlay />

      {/* Subtle gold line accents */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute left-0 top-[20%] h-px w-full bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
        <div className="absolute left-0 top-[80%] h-px w-full bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
      </div>

      {/* Decorative gold corner accents */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        {/* Top-left corner */}
        <div className="absolute left-6 top-6 hidden lg:block">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="opacity-30">
            <path d="M0 0 L60 0 L60 2 L2 2 L2 60 L0 60 Z" fill="#B5892E" />
          </svg>
        </div>
        {/* Bottom-right corner */}
        <div className="absolute bottom-6 right-6 hidden lg:block">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="opacity-30">
            <path d="M60 60 L0 60 L0 58 L58 58 L58 0 L60 0 Z" fill="#B5892E" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            {/* Overline with shimmer */}
            <motion.p
              variants={fadeIn}
              custom={0}
              className="gold-shimmer mb-6 inline-block rounded-sm border border-gold/20 bg-charcoal/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-gold backdrop-blur-md"
            >
              OPTIMISE Strategy
            </motion.p>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-serif text-4xl font-light leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Structures intelligentes
              <br />
              <span className="text-gold-gradient">pour entrepreneurs</span>
              <br />
              ambitieux.
            </motion.h1>

            {/* Decorative gold line under headline */}
            <motion.div
              variants={fadeIn}
              custom={1.5}
              className="mx-auto mt-6 flex items-center justify-center gap-3"
            >
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
              <div className="h-1.5 w-1.5 rotate-45 border border-gold/60 bg-transparent" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
            </motion.div>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-ivory/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] sm:text-lg md:text-xl"
            >
              OPTIMISE Strategy conçoit des architectures juridiques, fiscales et
              stratégiques sur mesure pour optimiser légalement votre fiscalité,
              sécuriser votre activité et accompagner votre croissance en France
              comme à l&apos;international.
            </motion.p>

            {/* CTA Buttons with vertical gold divider */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-0"
            >
              <button
                onClick={() => navigate('contact')}
                className="btn-sweep btn-ripple inline-flex items-center gap-2.5 rounded-lg bg-gold px-10 py-[18px] text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-[0_8px_30px_rgba(181,137,46,0.35)] shadow-lg shadow-gold/20"
              >
                Réserver un audit stratégique
                <ArrowRight className="h-4 w-4" />
              </button>
              {/* Thin vertical gold line separator */}
              <div className="hidden h-8 w-px bg-gold/30 sm:block sm:mx-5" />
              <button
                onClick={() => navigate('methode')}
                className="inline-flex items-center gap-2.5 rounded-lg border border-gold/40 bg-white/5 px-10 py-[18px] text-sm font-semibold text-gold backdrop-blur-sm transition-all hover:border-gold hover:bg-white/10 hover:shadow-[0_8px_30px_rgba(181,137,46,0.15)]"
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
                  className="card-gold-glow flex items-center gap-4 rounded-xl border border-white/10 border-l-2 border-l-gold/60 bg-charcoal/60 p-5 shadow-lg backdrop-blur-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                    <Icon className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {card.title}
                    </p>
                    <p className="mt-0.5 text-xs text-ivory/50">{card.desc}</p>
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
          <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-ivory/40">
            Découvrir
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-ivory/30" strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
