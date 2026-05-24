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
      className="relative flex flex-col overflow-hidden bg-[#111010] min-h-[calc(100dvh-4rem-1px)] sm:min-h-[calc(100dvh-5rem-1px)]"
    >
      {/* ── MOBILE background: uploaded cinematic video (hidden on sm+) ── */}
      <div className="absolute inset-0 z-0 sm:hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{ opacity: 0.38 }}
        >
          <source src="/images/hero-mobile.mp4" type="video/mp4" />
        </video>
        {/* Gradient overlay — preserves text legibility + luxury feel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(17,16,16,0.55) 0%, rgba(17,16,16,0.28) 40%, rgba(17,16,16,0.55) 75%, rgba(17,16,16,0.92) 100%)',
          }}
        />
      </div>
      {/* ── DESKTOP background: new luxury video (hidden on mobile) ── */}
      <div className="absolute inset-0 z-0 hidden sm:block">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-desktop-poster.webp"
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ opacity: 0.45 }}
        >
          <source src="/videos/hero-desktop.mp4" type="video/mp4" />
        </video>
        {/* Soft veil — enough contrast for text without killing the luxury brightness */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(17,16,16,0.35) 0%, rgba(17,16,16,0.22) 38%, rgba(17,16,16,0.42) 75%, rgba(17,16,16,0.68) 100%)',
          }}
        />
      </div>
      {/* Subtle centred radial glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(184,146,42,0.05) 0%, transparent 70%)',
        }}
      />
      {/* Main content — grows to fill available space, centers content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-10 sm:py-12 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>

            {/* Eyebrow — flanking rules */}
            <motion.div
              variants={fadeIn}
              custom={0}
              className="mb-8 sm:mb-10 flex items-center justify-center gap-5"
            >
              <div
                className="h-px w-12 sm:w-16"
                style={{ background: 'linear-gradient(to right, transparent, #B8922A)' }}
              />
              <span
                className="text-[9px] sm:text-[10px] font-sans font-medium tracking-[0.28em] sm:tracking-[0.32em]"
                style={{ color: '#B8922A' }}
              >
                ARCHITECTURES STRATÉGIQUES · LONDRES & NICE
              </span>
              <div
                className="h-px w-12 sm:w-16"
                style={{ background: 'linear-gradient(to left, transparent, #B8922A)' }}
              />
            </motion.div>

            {/* Headline — three lines */}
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
              style={{
                fontSize: 'clamp(28px, 5.5vw, 76px)',
                color: '#B8922A',
              }}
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
              className="mx-auto mt-7 mb-6 sm:mt-8 sm:mb-7"
              style={{
                width: 1,
                height: 40,
                background: 'linear-gradient(to bottom, #B8922A, transparent)',
              }}
            />

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              custom={2.5}
              className="mx-auto max-w-[440px] font-light tracking-wide text-[10px]"
              style={{ color: '#6B6358' }}
            >
              Architectures juridiques et fiscales sur mesure. Nous sécurisons votre patrimoine et accompagnons votre expansion internationale — en toute conformité.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-8 sm:mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4"
            >
              <button
                onClick={() => navigate('contact')}
                className="btn-sweep btn-ripple inline-flex items-center px-8 sm:px-10 py-[15px] text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 bg-[#c7b671] text-[#111010] border-t-[0px] border-r-[0px] border-b-[0px] border-l-[0px] rounded-tl-[333px] rounded-tr-[333px] rounded-br-[333px] rounded-bl-[333px]"
                style={{
                  background: '#B8922A',
                  color: '#111010',
                  border: 'none',
                }}
              >
                RÉSERVER UN AUDIT STRATÉGIQUE
              </button>
              <button
                onClick={() => navigate('methode')}
                className="inline-flex items-center px-7 sm:px-9 py-[14px] text-[10px] sm:text-[11px] font-light uppercase tracking-[0.14em] text-[#EDE8DF] transition-all duration-300 hover:border-[#B8922A]/60 rounded-tl-[33px] rounded-tr-[33px] rounded-br-[33px] rounded-bl-[33px] border-t-[3px] border-r-[3px] border-b-[3px] border-l-[3px]"
                style={{
                  background: 'none',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                DÉCOUVRIR LA MÉTHODE
              </button>
            </motion.div>

          </motion.div>
        </div>
      </div>
      {/* Scroll indicator — mobile only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 sm:hidden z-10"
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
