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
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-[#111010]">
      {/* Background video — very darkened */}
      <div className="absolute inset-0 z-0">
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

      {/* Subtle centred radial glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 55%, rgba(184,146,42,0.05) 0%, transparent 70%)',
        }}
      />

      {/* Content — centered */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-32 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-5xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>

            {/* Eyebrow — flanking rules */}
            <motion.div
              variants={fadeIn}
              custom={0}
              className="mb-14 flex items-center justify-center gap-5"
            >
              <div
                className="h-px w-16"
                style={{ background: 'linear-gradient(to right, transparent, #B8922A)' }}
              />
              <span
                className="text-[10px] font-sans font-medium tracking-[0.32em]"
                style={{ color: '#B8922A' }}
              >
                ARCHITECTURES STRATÉGIQUES · PARIS
              </span>
              <div
                className="h-px w-16"
                style={{ background: 'linear-gradient(to left, transparent, #B8922A)' }}
              />
            </motion.div>

            {/* Headline — weight 200, Cormorant Garamond */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-serif font-extralight leading-[1.03] tracking-[-0.01em] text-[#EDE8DF]"
              style={{ fontSize: 'clamp(52px, 8.5vw, 96px)' }}
            >
              Structures
            </motion.h1>
            <motion.h1
              variants={fadeUp}
              custom={1.3}
              className="font-serif font-extralight leading-[1.03] tracking-[-0.01em] italic"
              style={{
                fontSize: 'clamp(52px, 8.5vw, 96px)',
                color: '#B8922A',
              }}
            >
              intelligentes
            </motion.h1>
            <motion.h1
              variants={fadeUp}
              custom={1.6}
              className="font-serif font-extralight leading-[1.03] tracking-[-0.01em] text-[#EDE8DF]"
              style={{ fontSize: 'clamp(52px, 8.5vw, 96px)' }}
            >
              pour entrepreneurs exigeants.
            </motion.h1>

            {/* Vertical gold divider */}
            <motion.div
              variants={fadeIn}
              custom={2}
              className="mx-auto mt-10 mb-9"
              style={{
                width: 1,
                height: 48,
                background: 'linear-gradient(to bottom, #B8922A, transparent)',
              }}
            />

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              custom={2.5}
              className="mx-auto max-w-[480px] text-sm font-light leading-[1.9] tracking-wide"
              style={{ color: '#6B6358' }}
            >
              Architectures juridiques et fiscales sur mesure. Nous sécurisons votre patrimoine et accompagnons votre expansion internationale — en toute conformité.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-5"
            >
              <button
                onClick={() => navigate('contact')}
                className="btn-sweep btn-ripple inline-flex items-center px-10 py-[17px] text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300"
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
                className="inline-flex items-center px-9 py-[16px] text-[11px] font-light uppercase tracking-[0.14em] text-[#EDE8DF] transition-all duration-300 hover:border-[#B8922A]/60"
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

        {/* Scroll indicator — mobile only */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 sm:hidden"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" style={{ color: 'rgba(237,232,223,0.3)' }} strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      </div>

      {/* Trust strip */}
      <div
        className="relative z-10 hidden sm:flex items-center justify-center gap-10 px-8 pb-8 lg:gap-14"
        style={{ marginTop: -32 }}
      >
        {['Cabinet Français Agréé', '47+ Juridictions', 'Conformité Totale', 'Depuis 2012', 'Discrétion Absolue'].map((item) => (
          <div key={item} className="flex items-center gap-2.5">
            <div
              className="h-1 w-1 rounded-full flex-shrink-0"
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
    </section>
  );
}
