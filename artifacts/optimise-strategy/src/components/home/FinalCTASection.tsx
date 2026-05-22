'use client';

import { CTA_DATA } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { AnimatedSection } from './sections';

export default function FinalCTASection() {
  const { navigate } = useRouter();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-dark py-28 md:py-36"
    >
      {/* Single subtle centred glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(184,146,42,0.06) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">

        {/* Eyebrow */}
        <AnimatedSection>
          <div className="mb-12 flex items-center justify-center gap-5">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.5))' }} />
            <span className="text-[10px] font-sans font-medium uppercase tracking-[0.28em] text-gold">
              Passer à l&apos;action
            </span>
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.5))' }} />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={1}>
          <h2 className="font-serif text-4xl font-extralight leading-[1.08] tracking-tight text-white md:text-5xl lg:text-[3.5rem]">
            {CTA_DATA.title}
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={2}>
          <p className="mx-auto mt-7 max-w-md text-sm font-light leading-[1.9] text-white/40">
            {CTA_DATA.description}
          </p>
        </AnimatedSection>

        <AnimatedSection delay={3}>
          <div className="mt-12">
            <button
              onClick={() => navigate('contact')}
              className="btn-sweep inline-flex items-center px-12 py-[18px] text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#111010] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(184,146,42,0.25)]"
              style={{ background: '#B8922A', border: 'none' }}
            >
              {CTA_DATA.button}
            </button>
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
