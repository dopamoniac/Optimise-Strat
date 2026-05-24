'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, ChevronRight } from 'lucide-react';
import { SERVICES } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { staggerContainer, fadeUp, SectionHeader, ICON_MAP } from './sections';

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  return (
    <section id="services" className="relative overflow-hidden bg-background py-12 md:py-16">
      {/* Mobile background */}
      <img
        src="/images/services-bg-mobile.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
      />
      {/* Desktop background */}
      <img
        src="/images/services-bg-desktop.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 bg-[#f8f6f1]">
        <SectionHeader
          label="Nos expertises"
          title="Des solutions stratégiques complètes"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Building2;
            return (
              <motion.div
                key={service.slug}
                variants={fadeUp}
                custom={i}
                className="premium-card-tilt card-gold-glow card-luxury group rounded-xl border border-border/60 p-6 hover:border-gold/20 md:p-8 text-[#100f0f] bg-[#f8f6f1] border-t-[#b5892e] border-r-[#b5892e] border-b-[#b5892e] border-l-[#b5892e] border-t-[3px] border-r-[3px] border-b-[3px] border-l-[3px] rounded-tl-[55px] rounded-tr-[55px] rounded-br-[55px] rounded-bl-[55px]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/5 transition-colors group-hover:border-gold/40 group-hover:bg-gold/10 icon-hover-bounce">
                    <Icon className="h-6 w-6 text-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-sm font-medium text-gold/50">
                        0{i + 1}
                      </span>
                      <h3 className="font-serif text-xl font-medium text-foreground">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gold/70">
                      {service.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {service.shortDescription}
                    </p>
                    <button
                      onClick={() => navigate(`services/${service.slug}`)}
                      className="animated-underline mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold transition-colors hover:text-gold-light"
                    >
                      En savoir plus
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
