'use client';

import { AnimatedSection, SectionHeader } from './sections';

export default function PositioningSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <AnimatedSection>
            <SectionHeader
              label="Notre vision"
              title="Nous ne créons pas simplement des sociétés. Nous construisons des structures."
            />
          </AnimatedSection>
          <AnimatedSection delay={1}>
            <p className="mx-auto text-center text-lg leading-relaxed text-muted-foreground md:text-xl">
              Chaque entrepreneur possède une situation unique. Notre rôle est
              d&apos;analyser, concevoir et mettre en place une architecture cohérente,
              conforme et adaptée à vos objectifs.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
