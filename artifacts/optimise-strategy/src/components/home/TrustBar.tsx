'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { staggerContainer, fadeIn, ICON_MAP, TRUST_BADGES } from './sections';

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section className="relative border-y border-gold/8 bg-background py-6">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:gap-x-14 lg:gap-x-20"
        >
          {TRUST_BADGES.map((badge, i) => {
            const Icon = ICON_MAP[badge.icon] || ShieldCheck;
            return (
              <motion.div
                key={badge.label}
                variants={fadeIn}
                custom={i}
                className="flex items-center gap-2.5"
              >
                <Icon className="h-4 w-4 text-gold flex-shrink-0" strokeWidth={1.5} />
                <span className="whitespace-nowrap text-[11px] font-sans font-medium uppercase tracking-[0.12em] text-foreground/60">
                  {badge.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
