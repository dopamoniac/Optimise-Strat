'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { staggerContainer, fadeIn, ICON_MAP, TRUST_BADGES } from './sections';

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section className="relative border-y border-gold/10 bg-beige/30 py-7">
      {/* Subtle background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #B5892E 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-x-10 lg:gap-x-16"
        >
          {TRUST_BADGES.map((badge, i) => {
            const Icon = ICON_MAP[badge.icon] || ShieldCheck;
            return (
              <motion.div
                key={badge.label}
                variants={fadeIn}
                custom={i}
                className="flex items-center gap-2.5 text-sm text-muted-foreground icon-hover-bounce"
              >
                <Icon className="h-5 w-5 text-gold" />
                <span className="whitespace-nowrap font-medium text-foreground/80">
                  {badge.label}
                </span>
                {/* Gold dot separator (not on last item) */}
                {i < TRUST_BADGES.length - 1 && (
                  <span className="ml-1 hidden text-gold/40 md:inline">
                    ·
                  </span>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
