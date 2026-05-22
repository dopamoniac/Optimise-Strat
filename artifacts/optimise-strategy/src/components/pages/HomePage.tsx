'use client';

import { useRef, useState, useEffect } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
  type Variants,
} from 'framer-motion';
import {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  ShieldCheck,
  UserCheck,
  Clock,
  Award,
  ArrowRight,
  Check,
  ChevronRight,
  ChevronDown,
  X,
} from 'lucide-react';
import {
  SERVICES,
  TRUST_BADGES,
  CASE_STUDIES,
  OFFERS,
  METHODOLOGY_STEPS,
  JURISDICTIONS,
  CTA_DATA,
} from '@/lib/constants';
import { useRouter } from '@/lib/router';

// ───────────────────────────────────────────────────────────
// Icon mapping
// ───────────────────────────────────────────────────────────
const ICON_MAP: Record<string, React.ElementType> = {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  ShieldCheck,
  UserCheck,
  Clock,
  Award,
};

// ───────────────────────────────────────────────────────────
// Animation variants
// ───────────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: i * 0.1,
    },
  }),
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.7, ease: 'easeOut', delay: i * 0.08 },
  }),
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// ───────────────────────────────────────────────────────────
// Key Figures data
// ───────────────────────────────────────────────────────────
const KEY_FIGURES = [
  { value: 12, suffix: '', label: 'Juridictions stratégiques' },
  { value: 24, suffix: ' mois', label: 'Accompagnement minimum' },
  { value: 8, suffix: '', label: 'Domaines d\'expertise' },
  { value: 100, suffix: ' %', label: 'Approche légale et conforme' },
];

// ───────────────────────────────────────────────────────────
// Counter animation hook
// ───────────────────────────────────────────────────────────
function useCounter(end: number, duration: number = 1.5, shouldStart: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;
    let start = 0;
    const startTime = performance.now();

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }, [end, duration, shouldStart]);

  return count;
}

// ───────────────────────────────────────────────────────────
// Reusable: Section wrapper with in-view animation
// ───────────────────────────────────────────────────────────
function AnimatedSection({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={fadeUp}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────
// Reusable: SectionHeader
// ───────────────────────────────────────────────────────────
function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={fadeUp}
      className="mb-16 text-center"
    >
      <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {label}
      </span>
      <h2 className="font-serif text-3xl font-light leading-tight text-foreground md:text-4xl lg:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-6 h-px w-16 bg-gold/40" />
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────
// 1. HERO SECTION
// ───────────────────────────────────────────────────────────
function HeroSection() {
  const { navigate } = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const circleY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const heroCards = [
    { icon: Search, title: 'Audit stratégique', desc: 'Diagnostic complet de votre situation' },
    { icon: Building2, title: 'Architecture sur mesure', desc: 'Structuration juridique et fiscale' },
    { icon: Clock, title: 'Suivi 24 mois', desc: 'Accompagnement long terme' },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-ivory">
      {/* Noise texture overlay */}
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Abstract gold horizontal lines */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-[20%] h-px w-full bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        <div className="absolute left-0 top-[40%] h-px w-full bg-gradient-to-r from-transparent via-gold/8 to-transparent" />
        <div className="absolute left-0 top-[60%] h-px w-full bg-gradient-to-r from-transparent via-gold/6 to-transparent" />
        <div className="absolute left-0 top-[80%] h-px w-full bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
      </div>

      {/* Animated gold circle motif with parallax */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ y: circleY }}
      >
        <svg
          width="700"
          height="700"
          viewBox="0 0 700 700"
          fill="none"
          className="h-[400px] w-[400px] opacity-[0.12] md:h-[600px] md:w-[600px] lg:h-[700px] lg:w-[700px]"
          style={{ animation: 'gold-ring-rotate 60s linear infinite' }}
        >
          <circle cx="350" cy="350" r="340" stroke="#B5892E" strokeWidth="0.5" />
          <circle cx="350" cy="350" r="280" stroke="#B5892E" strokeWidth="0.5" strokeDasharray="8 12" />
          <circle cx="350" cy="350" r="220" stroke="#D6B76A" strokeWidth="0.5" />
          <circle cx="350" cy="350" r="160" stroke="#B5892E" strokeWidth="0.3" strokeDasharray="4 8" />
          <circle cx="350" cy="350" r="100" stroke="#D6B76A" strokeWidth="0.5" />
          {/* Brand motif: horizontal gold line through the center */}
          <line x1="0" y1="350" x2="700" y2="350" stroke="#B5892E" strokeWidth="0.5" opacity="0.25" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            {/* Overline with shimmer */}
            <motion.p
              variants={fadeIn}
              custom={0}
              className="gold-shimmer mb-6 inline-block rounded-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-gold"
            >
              OPTIMISE Strategy
            </motion.p>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-serif text-4xl font-light leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Structures intelligentes
              <br />
              <span className="text-gold-gradient">pour entrepreneurs</span>
              <br />
              ambitieux.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
            >
              OPTIMISE Strategy conçoit des architectures juridiques, fiscales et
              stratégiques sur mesure pour optimiser légalement votre fiscalité,
              sécuriser votre activité et accompagner votre croissance en France
              comme à l&apos;international.
            </motion.p>

            {/* CTA Buttons with vertical gold divider */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-0"
            >
              <button
                onClick={() => navigate('contact')}
                className="btn-sweep inline-flex items-center gap-2 rounded-lg bg-gold px-8 py-4 text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg"
              >
                Réserver un audit stratégique
                <ArrowRight className="h-4 w-4" />
              </button>
              {/* Thin vertical gold line separator */}
              <div className="hidden h-8 w-px bg-gold/30 sm:block sm:mx-5" />
              <button
                onClick={() => navigate('methode')}
                className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-charcoal px-8 py-4 text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-graphite"
              >
                Découvrir notre méthode
                <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Premium mini cards with gold left border */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="absolute bottom-8 left-1/2 z-20 w-full max-w-3xl -translate-x-1/2 px-4 sm:bottom-12 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {heroCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={fadeUp}
                  custom={i + 4}
                  className="card-gold-glow flex items-center gap-4 rounded-xl border border-border/30 border-l-2 border-l-gold/60 bg-white/80 p-5 shadow-sm backdrop-blur-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                    <Icon className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {card.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{card.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// 2. TRUST BAR
// ───────────────────────────────────────────────────────────
function TrustBar() {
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
                className="flex items-center gap-2.5 text-sm text-muted-foreground"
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

// ───────────────────────────────────────────────────────────
// KEY FIGURES SECTION
// ───────────────────────────────────────────────────────────
function KeyFiguresSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="relative overflow-hidden bg-charcoal py-20 md:py-28">
      {/* Subtle gold decorative circle in background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[200px] w-[200px] rounded-full border border-gold/[0.07] md:h-[400px] md:w-[400px]" />
        <div className="absolute left-1/2 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.05] md:h-[260px] md:w-[260px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0"
        >
          {KEY_FIGURES.map((fig, i) => (
            <KeyFigureItem key={fig.label} fig={fig} index={i} isInView={isInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function KeyFigureItem({
  fig,
  index,
  isInView,
}: {
  fig: (typeof KEY_FIGURES)[0];
  index: number;
  isInView: boolean;
}) {
  const displayedValue = useCounter(fig.value, 2, isInView);

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="relative flex flex-col items-center justify-center px-4 py-4 text-center"
    >
      {/* Vertical separator on desktop (not first, not after 2nd on mobile) */}
      {index > 0 && index < 4 && (
        <div className="pointer-events-none absolute left-0 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/30 to-transparent md:block" />
      )}

      {/* Horizontal separator on mobile (not on last) */}
      {index < 3 && (
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-16 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/30 to-transparent md:hidden" />
      )}

      {/* Number with gold gradient */}
      <span className="text-gold-gradient font-serif text-5xl font-light tracking-tight md:text-6xl">
        {displayedValue}
        <span className="font-serif text-4xl font-light md:text-5xl">{fig.suffix}</span>
      </span>

      {/* Label */}
      <span className="mt-3 text-xs font-medium uppercase tracking-[0.15em] text-white/50 md:text-sm">
        {fig.label}
      </span>
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────
// 3. POSITIONING SECTION
// ───────────────────────────────────────────────────────────
function PositioningSection() {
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

// ───────────────────────────────────────────────────────────
// 4. SERVICES SECTION
// ───────────────────────────────────────────────────────────
function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                className="card-gold-glow group rounded-xl border border-border/60 bg-ivory/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/20 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/5 transition-colors group-hover:border-gold/40 group-hover:bg-gold/10">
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

// ───────────────────────────────────────────────────────────
// 5. METHOD PREVIEW SECTION
// ───────────────────────────────────────────────────────────
function MethodPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  const previewSteps = METHODOLOGY_STEPS.slice(0, 5);

  return (
    <section id="methode" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Notre méthode"
          title="Une approche structurée pour des résultats concrets"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="relative mx-auto max-w-3xl"
        >
          {/* Vertical gold line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent md:left-[27px]" />

          <div className="space-y-12">
            {previewSteps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                custom={i}
                className="relative flex gap-6 md:gap-8"
              >
                {/* Connecting dots on the vertical line between steps */}
                {i < previewSteps.length - 1 && (
                  <div className="absolute bottom-[-28px] left-[23px] flex flex-col items-center gap-3 md:left-[27px]">
                    <div className="h-1.5 w-1.5 rounded-full bg-gold/30" />
                    <div className="h-1.5 w-1.5 rounded-full bg-gold/20" />
                  </div>
                )}

                {/* Step number circle with gold background */}
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10 md:h-14 md:w-14 ${
                    i === 0 ? 'subtle-pulse-gold bg-gold' : ''
                  }`}
                >
                  <span
                    className={`font-serif text-lg font-semibold md:text-xl ${
                      i === 0 ? 'text-charcoal' : 'text-gold'
                    }`}
                  >
                    {step.number}
                  </span>
                </div>
                {/* Content */}
                <div className="pt-1 md:pt-2">
                  <h3 className="font-serif text-xl font-medium text-foreground md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <AnimatedSection delay={1} className="mt-16 text-center">
          <button
            onClick={() => navigate('methode')}
            className="btn-sweep inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-charcoal px-8 py-4 text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-graphite"
          >
            Découvrir notre méthode complète
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// 6. INTERNATIONAL PREVIEW SECTION
// ───────────────────────────────────────────────────────────
function InternationalPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const featuredJurisdictions = [
    JURISDICTIONS.find((j) => j.slug === 'france')!,
    JURISDICTIONS.find((j) => j.slug === 'luxembourg')!,
    JURISDICTIONS.find((j) => j.slug === 'dubai')!,
    JURISDICTIONS.find((j) => j.slug === 'royaume-uni')!,
    JURISDICTIONS.find((j) => j.slug === 'singapour')!,
    JURISDICTIONS.find((j) => j.slug === 'estonie')!,
  ].filter(Boolean);

  return (
    <section
      id="international"
      className="relative overflow-hidden bg-charcoal py-24 md:py-32"
    >
      {/* Decorative map-like CSS elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(181,137,46,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(181,137,46,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Decorative circles */}
        <div className="absolute left-[15%] top-[20%] h-32 w-32 rounded-full border border-gold/5" />
        <div className="absolute left-[55%] top-[30%] h-48 w-48 rounded-full border border-gold/5" />
        <div className="absolute left-[35%] top-[60%] h-24 w-24 rounded-full border border-gold/5" />
        <div className="absolute left-[75%] top-[50%] h-36 w-36 rounded-full border border-gold/5" />
        {/* Connection lines */}
        <svg
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="20%"
            y1="25%"
            x2="55%"
            y2="35%"
            stroke="#B5892E"
            strokeWidth="0.5"
            opacity="0.08"
          />
          <line
            x1="55%"
            y1="35%"
            x2="80%"
            y2="55%"
            stroke="#B5892E"
            strokeWidth="0.5"
            opacity="0.08"
          />
          <line
            x1="40%"
            y1="65%"
            x2="20%"
            y2="25%"
            stroke="#B5892E"
            strokeWidth="0.5"
            opacity="0.08"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="International"
          title="Une présence stratégique à travers le monde"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuredJurisdictions.map((jurisdiction, i) => {
            const isExpanded = expandedSlug === jurisdiction.slug;
            return (
              <motion.div
                key={jurisdiction.slug}
                variants={fadeUp}
                custom={i}
                className="card-gold-glow group relative rounded-xl border border-gold/15 bg-graphite/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-graphite/80"
              >
                {/* Hover glow overlay */}
                <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: 'inset 0 0 40px rgba(181, 137, 46, 0.05)' }} />

                <div className="relative">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-4xl leading-none">
                      {jurisdiction.flag}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-white">
                        {jurisdiction.name}
                      </h3>
                      <span className="text-xs text-gold/60">
                        {jurisdiction.region}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-white/60">
                    {jurisdiction.strategicUse.slice(0, 120)}
                    {!isExpanded && '...'}
                  </p>

                  {/* Expandable section */}
                  <div className={`expand-content ${isExpanded ? 'expanded' : ''}`}>
                    <div>
                      <div className="mt-3 space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold/70">
                          Avantages clés
                        </p>
                        <ul className="space-y-1">
                          {jurisdiction.advantages.slice(0, 3).map((adv) => (
                            <li
                              key={adv}
                              className="flex items-start gap-2 text-sm text-white/50"
                            >
                              <Check className="mt-0.5 h-3 w-3 shrink-0 text-gold/60" />
                              <span>{adv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      setExpandedSlug(isExpanded ? null : jurisdiction.slug)
                    }
                    className="animated-underline mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold/80 transition-colors hover:text-gold"
                  >
                    {isExpanded ? 'Voir moins' : 'En savoir plus'}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <AnimatedSection delay={1} className="mt-12 text-center">
          <button
            onClick={() => navigate('international')}
            className="btn-sweep inline-flex items-center gap-2 rounded-lg border border-gold/30 px-8 py-4 text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-gold/10"
          >
            Voir toutes les juridictions
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// 7. TRUST / CREDIBILITY SECTION
// ───────────────────────────────────────────────────────────
const TRUST_MODULES = [
  {
    title: 'Approche sur mesure',
    description:
      'Chaque architecture est conçue pour votre situation unique.',
    icon: UserCheck,
  },
  {
    title: 'Vision fiscale + juridique + business',
    description:
      'Une approche transversale pour une stratégie complète.',
    icon: Network,
  },
  {
    title: 'Partenaires locaux',
    description:
      'Un réseau de professionnels qualifiés dans chaque juridiction.',
    icon: Globe,
  },
  {
    title: 'Conformité prioritaire',
    description:
      'Le respect du cadre légal est au cœur de notre approche.',
    icon: ShieldCheck,
  },
  {
    title: 'Suivi long terme',
    description:
      'Un accompagnement continu pendant au moins 24 mois.',
    icon: Clock,
  },
  {
    title: 'Pilotage centralisé',
    description: "Un interlocuteur unique pour coordonner l'ensemble.",
    icon: Award,
  },
];

function TrustCredibilitySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Subtle background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-beige/20 via-transparent to-beige/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Pourquoi nous choisir"
          title="Les fondements de notre approche"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TRUST_MODULES.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <TrustModuleCard
                key={mod.title}
                mod={mod}
                Icon={Icon}
                index={i}
                isInView={isInView}
              />
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function TrustModuleCard({
  mod,
  Icon,
  index,
  isInView,
}: {
  mod: (typeof TRUST_MODULES)[0];
  Icon: React.ElementType;
  index: number;
  isInView: boolean;
}) {
  const displayedCount = useCounter(index + 1, 1.2, isInView);

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="card-gold-glow group relative overflow-hidden rounded-xl border border-border/60 bg-white p-6 transition-all duration-300 hover:-translate-y-1 md:p-8"
    >
      {/* Gold accent line on top - animated width */}
      <div className="trust-accent-line absolute left-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold" />

      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
          <Icon className="h-5 w-5 text-gold" />
        </div>
        <span className="font-serif text-2xl font-light text-gold/30">
          {String(displayedCount).padStart(2, '0')}
        </span>
      </div>
      <h3 className="font-serif text-lg font-medium text-foreground">
        {mod.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {mod.description}
      </p>
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────
// COMPARISON SECTION
// ───────────────────────────────────────────────────────────
const COMPARISON_OPTIMISE = [
  'Partenaire stratégique, pas simple prestataire',
  'Vision fiscale + juridique + business transversale',
  'Accompagnement long terme (24 mois minimum)',
  'Conformité prioritaire, pas offshore par défaut',
  'Architecture cohérente et évolutive',
  'Un seul interlocuteur dédié',
];

const COMPARISON_CLASSIC = [
  'Prestataire de formalités',
  'Vision cloisonnée (fiscaliste, juriste, comptable)',
  'Mission ponctuelle',
  'Solutions génériques ou offshore standard',
  'Structure figée',
  'Multiples interlocuteurs',
];

function ComparisonSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Notre différence"
          title="Pourquoi OPTIMISE Strategy"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* OPTIMISE Strategy column */}
          <motion.div
            variants={fadeUp}
            custom={0}
            className="rounded-xl border border-gold/20 bg-gold/[0.04] p-6 md:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15">
                <Check className="h-5 w-5 text-gold" />
              </div>
              <h3 className="font-serif text-lg font-medium text-foreground">
                OPTIMISE Strategy
              </h3>
            </div>
            <ul className="space-y-4">
              {COMPARISON_OPTIMISE.map((item, i) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  custom={i + 1}
                  className="flex items-start gap-3"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-sm leading-relaxed text-foreground/80">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Classic approach column */}
          <motion.div
            variants={fadeUp}
            custom={0}
            className="rounded-xl border border-border/40 bg-muted/50 p-6 md:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <X className="h-5 w-5 text-muted-foreground/60" />
              </div>
              <h3 className="font-serif text-lg font-medium text-muted-foreground">
                Approche classique
              </h3>
            </div>
            <ul className="space-y-4">
              {COMPARISON_CLASSIC.map((item, i) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  custom={i + 1}
                  className="flex items-start gap-3"
                >
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40" />
                  <span className="text-sm leading-relaxed text-muted-foreground/60">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// 8. CASE STUDIES PREVIEW
// ───────────────────────────────────────────────────────────
function CaseStudiesPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  return (
    <section id="etudes-de-cas" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Nos missions"
          title="Exemples de missions réalisées"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {CASE_STUDIES.map((cs, i) => (
            <motion.div
              key={cs.slug}
              variants={fadeUp}
              custom={i}
              className="card-gold-glow group relative flex flex-col overflow-hidden rounded-xl border border-border/60 bg-white transition-all duration-300 hover:-translate-y-1 md:flex-row md:flex-col lg:flex-col"
            >
              {/* Gold accent line */}
              <div className="h-1 w-full bg-gradient-to-r from-gold/60 via-gold to-gold/60" />

              {/* Abstract watermark number */}
              <span className="pointer-events-none absolute -right-4 -top-2 font-serif text-[120px] font-bold leading-none text-gold/[0.04] select-none">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="relative flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 border-l-2 border-l-gold pl-2.5 text-xs font-semibold text-gold">
                    Cas anonymisé
                  </span>
                  <span className="rounded-md bg-charcoal/5 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {cs.category}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-medium leading-snug text-foreground">
                  {cs.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {cs.summary}
                </p>
                <div className="mt-5 border-t border-border/40 pt-4">
                  <button
                    onClick={() => navigate('etudes-de-cas')}
                    className="animated-underline inline-flex items-center gap-1 text-sm font-medium text-gold transition-colors hover:text-gold-light"
                  >
                    Lire le détail
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatedSection delay={1} className="mt-12 text-center">
          <button
            onClick={() => navigate('etudes-de-cas')}
            className="btn-sweep inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-charcoal px-8 py-4 text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-graphite"
          >
            Voir toutes les études de cas
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// 9. OFFERS PREVIEW
// ───────────────────────────────────────────────────────────
function OffersPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="offres" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Nos offres"
          title="Des formules adaptées à vos besoins"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {OFFERS.map((offer, i) => (
            <motion.div
              key={offer.slug}
              variants={fadeUp}
              custom={i}
              className={`card-gold-glow group relative flex flex-col overflow-hidden rounded-xl border bg-ivory/50 transition-all duration-300 hover:-translate-y-1 ${
                offer.featured
                  ? 'border-gold/30 shadow-lg ring-1 ring-gold/20 md:-mt-2 md:mb-[-1rem]'
                  : 'border-border/60 hover:border-gold/20'
              }`}
            >
              {/* Featured: gold gradient background at top */}
              {offer.featured && (
                <div className="relative h-20 bg-gradient-to-br from-gold via-gold-light to-gold">
                  {/* Recommended ribbon */}
                  <div className="absolute -left-1 top-4 flex items-center">
                    <div className="flex items-center rounded-r-md bg-gold px-3 py-1 text-xs font-bold text-charcoal shadow-sm">
                      <Award className="mr-1 h-3 w-3" />
                      Recommandé
                    </div>
                  </div>
                </div>
              )}

              {/* Regular accent line for non-featured */}
              {!offer.featured && (
                <div className="h-1 w-full bg-gradient-to-r from-gold/30 via-gold/60 to-gold/30" />
              )}

              <div className="flex flex-1 flex-col p-6">
                {!offer.featured && offer.slug === 'pack-premium' && (
                  <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-md bg-gold px-2.5 py-1 text-xs font-semibold text-charcoal">
                    <Award className="h-3 w-3" />
                    Recommandé
                  </span>
                )}
                <span className="text-xs font-semibold uppercase tracking-wider text-gold/70">
                  {offer.subtitle}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-foreground">
                  {offer.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {offer.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {offer.includes.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-foreground/70"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/10">
                        <Check className="h-2.5 w-2.5 text-gold" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                  {offer.includes.length > 4 && (
                    <li className="text-xs text-muted-foreground">
                      +{offer.includes.length - 4} autres prestations
                    </li>
                  )}
                </ul>
                <p className="mt-5 border-t border-border/40 pt-4 text-center text-sm font-medium text-gold">
                  Sur devis après audit
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// 10. FINAL CTA SECTION
// ───────────────────────────────────────────────────────────
function FinalCTASection() {
  const { navigate } = useRouter();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-charcoal py-24 md:py-32"
    >
      {/* Subtle gold gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(181,137,46,0.06) 0%, transparent 60%)',
        }}
      />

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
              className="btn-sweep inline-flex items-center gap-2 rounded-lg bg-gold px-12 py-5 text-base font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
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

// ───────────────────────────────────────────────────────────
// MAIN HOMEPAGE
// ───────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <TrustBar />
      <KeyFiguresSection />
      <PositioningSection />
      <ServicesSection />
      <MethodPreviewSection />
      <InternationalPreviewSection />
      <TrustCredibilitySection />
      <ComparisonSection />
      <CaseStudiesPreviewSection />
      <OffersPreviewSection />
      <FinalCTASection />
    </main>
  );
}
