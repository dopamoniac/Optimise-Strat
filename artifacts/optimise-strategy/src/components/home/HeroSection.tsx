'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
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

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-charcoal">
      {/* Hero Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
          poster="/images/hero-bg.png"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/60 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-charcoal/50" />
        {/* Bottom fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-charcoal to-transparent" />
      </div>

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
        <div className="absolute left-6 top-6 hidden lg:block">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="opacity-30">
            <path d="M0 0 L60 0 L60 2 L2 2 L2 60 L0 60 Z" fill="#B5892E" />
          </svg>
        </div>
        <div className="absolute bottom-6 right-6 hidden lg:block">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="opacity-30">
            <path d="M60 60 L0 60 L0 58 L58 58 L58 0 L60 0 Z" fill="#B5892E" />
          </svg>
        </div>
      </div>

      {/* Content — vertically centered */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            {/* Overline with shimmer */}
            <motion.p
              variants={fadeIn}
              custom={0}
              className="gold-shimmer mb-8 inline-block rounded-sm border border-gold/20 bg-charcoal/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-gold backdrop-blur-md"
            >
              OPTIMISE Strategy
            </motion.p>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-7xl"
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
              className="mx-auto mt-8 flex items-center justify-center gap-3"
            >
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
              <div className="h-1.5 w-1.5 rotate-45 border border-gold/60 bg-transparent" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
            </motion.div>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-ivory/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] sm:text-lg md:text-xl"
            >
              OPTIMISE Strategy conçoit des architectures juridiques, fiscales et
              stratégiques sur mesure pour optimiser légalement votre fiscalité,
              sécuriser votre activité et accompagner votre croissance en France
              comme à l&apos;international.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-0"
            >
              <button
                onClick={() => navigate('contact')}
                className="btn-sweep btn-ripple inline-flex items-center gap-2.5 rounded-lg bg-gold px-10 py-[18px] text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-[0_8px_30px_rgba(181,137,46,0.35)] shadow-lg shadow-gold/20"
              >
                Réserver un audit stratégique
                <ArrowRight className="h-4 w-4" />
              </button>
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

        {/* Scroll indicator — mobile only */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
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
