'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useInView , type Variants} from 'framer-motion';
import { Shield, Users, CheckCircle, TrendingUp, ChevronDown } from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { useRef } from 'react';

// ───────────────────────────────────────────────────────────
// Reasons data
// ───────────────────────────────────────────────────────────
const REASONS = [
  {
    number: '01',
    title: 'Expertise fiscale approfondie',
    description:
      'Nos conseillers maîtrisent l\'ensemble des dispositifs fiscaux français et internationaux. Chaque stratégie est personnalisée selon votre situation.',
    icon: Shield,
  },
  {
    number: '02',
    title: 'Accompagnement personnalisé',
    description:
      'Un interlocuteur unique dédié à votre dossier. Nous ne travaillons pas en série, mais en véritable partenariat.',
    icon: Users,
  },
  {
    number: '03',
    title: 'Conformité garantie',
    description:
      'Toutes nos stratégies sont validées par des avocats fiscalistes. Zéro risque pour nos clients.',
    icon: CheckCircle,
  },
  {
    number: '04',
    title: 'Résultats mesurables',
    description:
      'Nous nous engageons sur des objectifs chiffrés. Nos clients réalisent en moyenne 40% d\'économies sur leur charge fiscale.',
    icon: TrendingUp,
  },
];

// ───────────────────────────────────────────────────────────
// Animation variants
// ───────────────────────────────────────────────────────────
const contentVariants: Variants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.2, delay: 0.05 },
    },
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: {
      height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.3, delay: 0.1 },
    },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ───────────────────────────────────────────────────────────
// Single Reason Item (Accordion)
// ───────────────────────────────────────────────────────────
function ReasonItem({
  reason,
  index,
  isActive,
  onToggle,
}: {
  reason: (typeof REASONS)[number];
  index: number;
  isActive: boolean;
  onToggle: () => void;
}) {
  const Icon = reason.icon;
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={cardRef}
      variants={fadeUpItem}
      className={`relative cursor-pointer rounded-xl border transition-colors duration-300 card-corner-accent ${isInView ? 'in-view' : ''} ${
        isActive
          ? 'border-gold/25 bg-white shadow-sm'
          : 'border-gold/[0.08] bg-white/60 hover:border-gold/15 hover:bg-white/80'
      }`}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      aria-expanded={isActive}
    >
      {/* Animated gold corner accents */}
      <span className="corner-tl" />
      <span className="corner-tr" />
      <span className="corner-bl" />
      <span className="corner-br" />
      {/* Gold left border accent when active */}
      <div
        className={`absolute bottom-0 left-0 top-0 w-1 rounded-l-xl transition-all duration-400 ${
          isActive
            ? 'bg-gradient-to-b from-gold to-gold-light opacity-100'
            : 'bg-gold/0 opacity-0'
        }`}
      />

      <div className="flex items-start gap-4 p-5 md:p-6">
        {/* Icon in small gold circle */}
        <div
          className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            isActive
              ? 'bg-gold/15 text-gold'
              : 'bg-gold/[0.08] text-gold/60'
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        {/* Number + title + chevron */}
        <div className="flex flex-1 items-start justify-between gap-3">
          <div className="flex-1">
            {/* Number in gold gradient */}
            <span className="text-gold-gradient mb-0.5 block text-xs font-bold tracking-widest">
              {reason.number}
            </span>
            <h3 className="font-serif text-lg font-semibold text-foreground md:text-xl">
              {reason.title}
            </h3>
          </div>

          {/* Chevron */}
          <motion.div
            animate={{ rotate: isActive ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
              isActive
                ? 'bg-gold/10 text-gold'
                : 'text-muted-foreground/40'
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </div>
      </div>

      {/* Expandable description */}
      <AnimatePresence initial={false}>
        {isActive && (
          <motion.div
            key="content"
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={contentVariants}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pl-20 md:px-6 md:pb-6 md:pl-[4.5rem]">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
              {/* Progress bar indicator */}
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-gold/[0.08]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{
                    duration: 1.2,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.2,
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────
// Main Component
// ───────────────────────────────────────────────────────────
export default function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (index: number) => {
    setActiveIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Subtle background pattern */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #B5892E 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Decorative gold circles */}
        <div className="absolute right-[10%] top-[15%] h-40 w-40 rounded-full border border-gold/[0.03]" />
        <div className="absolute bottom-[25%] left-[5%] h-56 w-56 rounded-full border border-gold/[0.025]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <RevealOnScroll className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Pourquoi nous choisir
          </span>
          <h2 className="heading-glow font-serif text-3xl font-light leading-tight text-foreground md:text-4xl lg:text-5xl">
            L&apos;excellence au service de votre réussite
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-gold/40" />
        </RevealOnScroll>

        {/* Accordion items */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col gap-4"
        >
          {REASONS.map((reason, index) => (
            <ReasonItem
              key={reason.number}
              reason={reason}
              index={index}
              isActive={activeIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </motion.div>

        {/* Bottom decorative element */}
        <RevealOnScroll delay={0.5} className="mt-14 text-center">
          <div className="mx-auto flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/20" />
            <div className="flex h-2 w-2 items-center justify-center rounded-full bg-gold/30" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/20" />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
