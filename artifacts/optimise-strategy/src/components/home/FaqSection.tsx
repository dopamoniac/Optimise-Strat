'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { staggerContainer, fadeUp, AnimatedSection, SectionHeader, FAQ_ITEMS } from './sections';

export default function FaqSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const goToContact = useCallback(() => {
    window.history.pushState(null, '', '/contact');
    dispatchEvent(new PopStateEvent('popstate'));
  }, []);

  return (
    <section className="relative py-24 md:py-32">
      {/* Subtle background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-beige/10 via-transparent to-ivory/30" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Questions fréquentes"
          title="Vous avez des questions ?"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="space-y-4"
        >
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className="card-gold-glow overflow-hidden rounded-xl border border-border/60 bg-white"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <h3 className="pr-4 font-serif text-base font-medium text-foreground">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`expand-content ${isOpen ? 'expanded' : ''}`}
                >
                  <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <AnimatedSection delay={1} className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Vous avez d&apos;autres questions ?{' '}
            <button
              onClick={goToContact}
              className="animated-underline font-medium text-gold transition-colors hover:text-gold-light"
            >
              Contactez-nous
            </button>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
