'use client';

import { motion , type Variants} from 'framer-motion';
import {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES, METHODOLOGY_STEPS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { LuxurySectionDivider } from '@/components/ui/LuxurySectionDivider';

const ICON_MAP: Record<string, LucideIcon> = {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
};

function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative py-20 sm:py-28 text-center overflow-hidden bg-[#0F0F0F]">
      {/* Mobile background image */}
      <img
        src="/images/services-bg-mobile.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
      />
      {/* Desktop background image */}
      <img
        src="/images/services-bg-desktop.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
      />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 60%, rgba(184,146,42,0.05) 0%, transparent 70%)' }} />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
          <div className="mb-10 flex items-center justify-center gap-4">
            <div className="h-px w-10" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.5))' }} />
            <span className="text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] text-gold">Nos expertises</span>
            <div className="h-px w-10" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.5))' }} />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-extralight tracking-tight leading-[1.06] text-[#EDE8DF]">
            {title}
          </h1>
          <p className="mt-7 text-sm font-light leading-[1.9] text-[#6B6358] max-w-xl mx-auto">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <main className="min-h-screen">
      <PageHero
        title="Nos expertises"
        subtitle="Des solutions stratégiques complètes pour entrepreneurs ambitieux"
      />
      {/* Intro paragraph */}
      <section className="pb-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base sm:text-lg font-light leading-relaxed text-muted-gradient pl-[0px] mt-[23px] mb-[23px]"
          >
            Chaque prestation est conduite selon la même exigence de rigueur et
            de conformité. Notre approche transversale intègre les dimensions
            fiscales, juridiques et business pour des résultats concrets et
            pérennes.
          </motion.p>
        </div>
      </section>
      {/* Services Grid — Editorial layout with pattern-dots background */}
      <section className="py-16 relative">
        <div className="absolute inset-0 pattern-dots pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <RevealOnScroll>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
            {SERVICES.map((service, idx) => {
              const IconComponent = ICON_MAP[service.icon] || Building2;
              const number = String(idx + 1).padStart(2, '0');
              return (
                <motion.article
                  key={service.slug}
                  variants={itemVariants}
                  onClick={() => navigate(`services/${service.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`services/${service.slug}`);
                    }
                  }}
                  className="group relative bg-card border border-border/60 rounded-sm p-6 sm:p-8 md:p-10 cursor-pointer card-luxury card-hover-lift card-gold-border transition-all duration-300 overflow-hidden"
                >
                  {/* Number watermark */}
                  <span className="absolute top-6 right-6 font-serif text-6xl font-bold text-gold/[0.05] leading-none select-none">
                    {number}
                  </span>

                  <div className="relative">
                    {/* Icon + number row */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex-shrink-0 w-14 h-14 rounded-full border border-gold/20 bg-gold-muted/40 flex items-center justify-center group-hover:border-gold/40 group-hover:bg-gold/10 transition-all duration-300">
                        <IconComponent className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <span className="text-gold text-xs font-mono tracking-widest block mb-0.5">
                          {number}
                        </span>
                        <span className="text-xs text-gold font-medium">
                          {service.subtitle}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-foreground group-hover:text-gold transition-colors duration-300 mb-4">
                      {service.title}
                    </h3>

                    {/* Longer editorial description */}
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-3 font-light text-pretty">
                      {service.shortDescription}
                    </p>

                    {/* Show who it's for */}
                    <p className="text-muted-foreground/70 text-sm leading-relaxed font-light mb-6">
                      {service.who}
                    </p>

                    {/* CTA link */}
                    <div className="flex items-center gap-2 text-gold text-sm font-medium group-hover:gap-3 transition-all duration-300 animated-underline">
                      <span>En savoir plus</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Top gold accent on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
                </motion.article>
              );
            })}
            </motion.div>
          </RevealOnScroll>
        </div>
      </section>
      <LuxurySectionDivider />
      {/* ===== PROCESSUS COMMUN SECTION ===== */}
      <section className="py-20 bg-gradient-gold-subtle relative">
        <div className="absolute inset-0 pattern-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: heading */}
            <div className="lg:col-span-2">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="sticky top-32"
              >
                <motion.p
                  variants={itemVariants}
                  className="text-gold text-sm tracking-[0.2em] uppercase mb-4"
                >
                  Méthodologie
                </motion.p>
                <motion.h2
                  variants={itemVariants}
                  className="font-serif text-3xl sm:text-4xl text-foreground mb-4 heading-glow"
                >
                  Un processus commun
                </motion.h2>
                <motion.div
                  variants={itemVariants}
                  className="w-12 h-[1px] bg-gradient-to-r from-gold to-gold/30 mb-6"
                />
                <motion.p
                  variants={itemVariants}
                  className="text-muted-foreground text-base leading-relaxed font-light mb-6"
                >
                  Chaque engagement suit la même méthode en 6 étapes, conçue
                  pour garantir rigueur, transparence et résultats.
                </motion.p>
                {/* Gold decorative circle */}
                <motion.div variants={itemVariants} className="hidden lg:block mt-8">
                  <div className="w-20 h-20 rounded-full border border-gold/15 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border border-gold/25 flex items-center justify-center">
                      <div className="w-5 h-5 rounded-full bg-gold/20" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Right: 6-step list */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={containerVariants}
              className="lg:col-span-3 space-y-0"
            >
              {METHODOLOGY_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  className="flex gap-5 group"
                >
                  {/* Timeline connector */}
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full border border-gold/30 bg-gold-muted/30 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/10 group-hover:border-gold/50 transition-all duration-300 step-connector-dot">
                      <span className="text-gold font-serif text-sm font-medium">
                        {step.number}
                      </span>
                    </div>
                    {idx < METHODOLOGY_STEPS.length - 1 && (
                      <div className="w-px flex-1 min-h-[32px] bg-gradient-to-b from-gold/25 to-gold/5" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pb-8">
                    <h4 className="font-serif text-lg text-foreground mb-1 group-hover:text-gold transition-colors duration-300">
                      {step.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      <LuxurySectionDivider />
      {/* Bottom CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="text-center glass-card rounded-sm p-6 sm:p-10 md:p-14 relative overflow-hidden bg-[#000000bf] border-t-[#d3ac58] border-r-[#d3ac58] border-b-[#d3ac58] border-l-[#d3ac58] border-t-[3px] border-r-[3px] border-b-[3px] border-l-[3px]"
          >
            {/* Decorative circles */}
            <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full border border-gold/10" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full border border-gold/[0.07]" />
            <div className="relative">
              <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
                Prochaine étape
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
                Identifiez votre besoin
              </h2>
              <div className="w-12 h-[1px] mx-auto mb-6 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed font-light">
                Nos experts analysent votre situation pour vous orienter vers la
                prestation la plus adaptée à vos objectifs.
              </p>
              <button
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-3 bg-charcoal hover:bg-graphite text-white px-8 py-3.5 rounded-sm text-sm font-medium transition-all duration-300 btn-sweep btn-gold-glow group"
              >
                Prendre rendez-vous
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
