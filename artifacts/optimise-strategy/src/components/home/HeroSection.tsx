'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { staggerContainer, fadeIn, fadeUp } from './sections';

export default function HeroSection() {
  const { navigate } = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col overflow-hidden bg-[#111010] sm:min-h-[calc(100dvh-5rem-1px)]"
    >

      {/* ── MOBILE ONLY: Cinematic hero video ───────────────────────────── */}
      {/* Hidden on sm+ — replaces all other media on mobile */}
      <div
        className="sm:hidden relative w-full flex-shrink-0 overflow-hidden rounded-b-3xl"
        style={{ height: '56vw', maxHeight: '52dvh', minHeight: 190 }}
      >
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/videos/hero-mobile.mp4" type="video/mp4" />
        </video>

        {/* Bottom gradient — bleeds into the dark section below */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #111010)' }}
        />
        {/* Subtle edge vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 110% 110% at 50% 50%, transparent 55%, rgba(17,16,16,0.55) 100%)',
          }}
        />
        {/* Gold shimmer line at top of video block */}
        <div
          className="absolute top-0 inset-x-0 h-px pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(184,146,42,0.35) 30%, rgba(184,146,42,0.35) 70%, transparent)',
          }}
        />
      </div>

      {/* ── DESKTOP ONLY: Subtle background video texture ───────────────── */}
      <div className="hidden sm:block absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-20"
          poster="/images/hero-bg.png"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#111010]/70 via-[#111010]/50 to-[#111010]/90" />
      </div>

      {/* Desktop centred radial gold glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] hidden sm:block"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(184,146,42,0.05) 0%, transparent 70%)',
        }}
      />

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>

            {/* Eyebrow */}
            <motion.div
              variants={fadeIn}
              custom={0}
              className="mb-7 sm:mb-10 flex items-center justify-center gap-5"
            >
              <div
                className="h-px w-12 sm:w-16"
                style={{ background: 'linear-gradient(to right, transparent, #B8922A)' }}
              />
              <span
                className="text-[9px] sm:text-[10px] font-sans font-medium tracking-[0.28em] sm:tracking-[0.32em]"
                style={{ color: '#B8922A' }}
              >
                ARCHITECTURES STRATÉGIQUES · PARIS
              </span>
              <div
                className="h-px w-12 sm:w-16"
                style={{ background: 'linear-gradient(to left, transparent, #B8922A)' }}
              />
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-serif font-extralight leading-[1.05] tracking-[-0.01em] text-[#EDE8DF]"
              style={{ fontSize: 'clamp(28px, 5.5vw, 76px)' }}
            >
              Structures
            </motion.h1>
            <motion.h1
              variants={fadeUp}
              custom={1.3}
              className="font-serif font-extralight leading-[1.05] tracking-[-0.01em] italic"
              style={{ fontSize: 'clamp(28px, 5.5vw, 76px)', color: '#B8922A' }}
            >
              intelligentes
            </motion.h1>
            <motion.h1
              variants={fadeUp}
              custom={1.6}
              className="font-serif font-extralight leading-[1.05] tracking-[-0.01em] text-[#EDE8DF]"
              style={{ fontSize: 'clamp(28px, 5.5vw, 76px)' }}
            >
              pour entrepreneurs exigeants.
            </motion.h1>

            {/* Vertical gold divider */}
            <motion.div
              variants={fadeIn}
              custom={2}
              className="mx-auto mt-6 mb-5 sm:mt-8 sm:mb-7"
              style={{
                width: 1,
                height: 36,
                background: 'linear-gradient(to bottom, #B8922A, transparent)',
              }}
            />

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              custom={2.5}
              className="mx-auto max-w-[440px] text-sm font-light leading-[1.85] tracking-wide"
              style={{ color: '#6B6358' }}
            >
              Architectures juridiques et fiscales sur mesure. Nous sécurisons votre patrimoine
              et accompagnons votre expansion internationale — en toute conformité.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-7 sm:mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4"
            >
              <button
                onClick={() => navigate('contact')}
                className="btn-sweep btn-ripple inline-flex items-center px-8 sm:px-10 py-[15px] text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300"
                style={{ background: '#B8922A', color: '#111010', border: 'none' }}
              >
                RÉSERVER UN AUDIT STRATÉGIQUE
              </button>
              <button
                onClick={() => navigate('methode')}
                className="inline-flex items-center px-7 sm:px-9 py-[14px] text-[10px] sm:text-[11px] font-light uppercase tracking-[0.14em] text-[#EDE8DF] transition-all duration-300 hover:border-[#B8922A]/60"
                style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                DÉCOUVRIR LA MÉTHODE
              </button>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Trust strip — desktop only */}
      <div className="relative z-10 hidden sm:flex items-center justify-center gap-8 lg:gap-12 px-8 pb-7 pt-2">
        {['Cabinet Français Agréé', '47+ Juridictions', 'Conformité Totale', 'Depuis 2012', 'Discrétion Absolue'].map((item) => (
          <div key={item} className="flex items-center gap-2">
            <div
              className="h-[3px] w-[3px] rounded-full flex-shrink-0"
              style={{ background: '#B8922A' }}
            />
            <span
              className="text-[10px] font-sans font-medium uppercase tracking-[0.14em]"
              style={{ color: '#3D3830' }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll indicator — mobile only, in-flow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center gap-1.5 pb-6 sm:hidden"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" style={{ color: 'rgba(237,232,223,0.3)' }} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
