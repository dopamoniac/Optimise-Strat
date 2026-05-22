'use client';

import { ArrowRight } from 'lucide-react';
import { CTA_DATA } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { GoldParticles } from '@/components/ui/GoldParticles';
import { AnimatedSection } from './sections';

export default function FinalCTASection() {
  const { navigate } = useRouter();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-dark noise-dark py-24 md:py-32"
    >
      {/* Subtle gold gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(181,137,46,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Gold floating particles */}
      <GoldParticles />

      {/* Multiple concentric gold circles */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[300px] w-[300px] rounded-full border border-gold/[0.06] md:h-[500px] md:w-[500px] lg:h-[700px] lg:w-[700px]" />
        <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.04] md:h-[380px] md:w-[380px] lg:h-[540px] lg:w-[540px]" />
        <div className="absolute left-1/2 top-1/2 h-[140px] w-[140px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.08] md:h-[260px] md:w-[260px] lg:h-[380px] lg:w-[380px]" />
        <div className="absolute left-1/2 top-1/2 h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.10] md:h-[140px] md:w-[140px] lg:h-[220px] lg:w-[220px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedSection>
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Passer à l&apos;action
          </span>
        </AnimatedSection>
        <AnimatedSection delay={1}>
          <h2 className="font-serif text-3xl font-light leading-tight text-white md:text-4xl lg:text-5xl">
            {CTA_DATA.title}
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
            {CTA_DATA.description}
          </p>
        </AnimatedSection>
        <AnimatedSection delay={3}>
          <div className="mt-10">
            <button
              onClick={() => navigate('contact')}
              className="btn-sweep btn-ripple inline-flex items-center gap-2 rounded-lg bg-gold px-12 py-5 text-base font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
            >
              {CTA_DATA.button}
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
