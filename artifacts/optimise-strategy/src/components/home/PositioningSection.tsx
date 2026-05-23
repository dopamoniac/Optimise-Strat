'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView , type Variants} from 'framer-motion';
import {
  Target,
  Layers,
  Compass,
  Eye,
  Lightbulb,
  ArrowRight,
} from 'lucide-react';
import { useRouter } from '@/lib/router';

const POSITIONING_CARDS = [
  {
    icon: Target,
    title: 'Analyse approfondie',
    description:
      "Nous étudions votre situation personnelle, fiscale et professionnelle pour identifier les leviers d'optimisation.",
  },
  {
    icon: Layers,
    title: 'Architecture sur mesure',
    description:
      'Nous concevons des structures juridiques cohérentes, conformes et évolutives adaptées à vos objectifs.',
  },
  {
    icon: Compass,
    title: 'Vision internationale',
    description:
      'Notre expertise couvre 12 juridictions pour bâtir des stratégies transfrontalières performantes.',
  },
  {
    icon: Eye,
    title: 'Pilotage stratégique',
    description:
      'Un interlocuteur dédié coordonne l\'ensemble de vos intervenants pour une exécution sans friction.',
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.12,
    },
  }),
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function PositioningSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax transforms for decorative elements
  const circleY1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const circleY2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const lineY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const { navigate } = useRouter();

  return (
    <section ref={sectionRef} className="relative py-14 md:py-20 overflow-hidden">
      {/* Subtle vertical gold accent lines */}
      <div className="absolute top-0 left-[15%] w-px h-full bg-gradient-to-b from-transparent via-gold/[0.05] to-transparent hidden lg:block pointer-events-none" />
      <div className="absolute top-0 right-[20%] w-px h-full bg-gradient-to-b from-transparent via-gold/[0.04] to-transparent hidden lg:block pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl mb-10">
          <motion.div
            ref={sectionRef}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="mb-5 text-center text-[33px]">
              <span style={{ fontFamily: "'Great Vibes', cursive", fontWeight: 400, fontSize: '2.4rem', color: '#b8922a', letterSpacing: '0.01em' }}>
                Notre vision
              </span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="font-serif text-3xl font-light leading-tight text-foreground md:text-4xl lg:text-5xl text-center"
            >
              Nous ne créons pas simplement des sociétés. Nous construisons des
              structures.
            </motion.h2>
            <motion.div
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-6 h-px w-16 bg-gold/40"
            />
            <motion.p
              variants={fadeUp}
              custom={3}
              className="mx-auto mt-8 text-center text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              Chaque entrepreneur possède une situation unique. Notre rôle est
              d&apos;analyser, concevoir et mettre en place une architecture
              cohérente, conforme et adaptée à vos objectifs.
            </motion.p>
          </motion.div>
        </div>

        {/* ── Positioning cards grid ── */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {POSITIONING_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                variants={fadeUp}
                custom={i}
                className="card-luxury card-hover-lift card-gold-glow card-gold-border group relative flex flex-col rounded-xl p-6 md:p-8 cursor-pointer"
                onClick={() => navigate('services')}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-gold/[0.08] transition-all duration-300 group-hover:bg-gold/15 group-hover:scale-105">
                  <Icon className="h-6 w-6 text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-lg font-medium text-foreground mb-3">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground flex-1">
                  {card.description}
                </p>
                <div className="mt-5 flex items-center gap-1.5 text-gold text-sm font-medium opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <span>En savoir plus</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Bottom CTA accent ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 text-center"
        >
          <div className="luxury-section-divider">
            <div className="diamond" />
          </div>
          <p className="mt-6 text-sm text-muted-foreground font-light">
            <Lightbulb className="inline w-3.5 h-3.5 text-gold mr-1.5 -mt-0.5" />
            Découvrez comment nous pouvons transformer votre vision en
            réalité.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
