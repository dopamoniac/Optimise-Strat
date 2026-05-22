'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView, type PanInfo } from 'framer-motion';
import { Star, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { AnimatedSection, SectionHeader } from './sections';

// ───────────────────────────────────────────────────────────
// Testimonial data (kept identical to original)
// ───────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote: "OPTIMISE Strategy a complètement réorganisé notre structure fiscale et juridique. Le gain d'efficacité est considérable.",
    context: "Entrepreneur du secteur technologique, structuration holding + SAS",
    rating: 5,
  },
  {
    quote: "Un accompagnement sur mesure qui a permis de sécuriser notre développement international. Chaque décision était argumentée et conforme.",
    context: "PDG d'entreprise e-commerce, déploiement en 3 juridictions",
    rating: 5,
  },
  {
    quote: "La vision transversale d'OPTIMISE Strategy fait toute la différence. Pas de solution générique, que des architectures réfléchies.",
    context: "Fondateur d'un groupe immobilier",
    rating: 5,
  },
];

const AUTOPLAY_INTERVAL = 5000;
const PROGRESS_DURATION = 5000;

// ───────────────────────────────────────────────────────────
// Decorative Gold Quotation Mark SVG
// ───────────────────────────────────────────────────────────
function GoldQuoteIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 24c-3.5 0-6-2.5-6-6s2.5-6 6-6c.8 0 1.5.15 2.2.4C14.5 9.4 12 6 8.5 4l2-2C16 5.5 20 10.5 20 18v16h-8V24h2zm20 0c-3.5 0-6-2.5-6-6s2.5-6 6-6c.8 0 1.5.15 2.2.4C34.5 9.4 32 6 28.5 4l2-2C36 5.5 40 10.5 40 18v16h-8V24h2z"
        fill="currentColor"
      />
    </svg>
  );
}

// ───────────────────────────────────────────────────────────
// Progress Bar Component
// ───────────────────────────────────────────────────────────
function ProgressBar({
  active,
  duration,
  onDone,
}: {
  active: boolean;
  duration: number;
  onDone?: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    startTimeRef.current = performance.now();

    function tick(now: number) {
      if (startTimeRef.current === null) return;
      const elapsed = now - startTimeRef.current;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);

      if (pct >= 100) {
        onDone?.();
        return;
      }

      intervalRef.current = requestAnimationFrame(tick);
    }

    intervalRef.current = requestAnimationFrame(tick);

    return () => {
      if (intervalRef.current) {
        cancelAnimationFrame(intervalRef.current);
        intervalRef.current = null;
      }
      startTimeRef.current = null;
    };
  }, [active, duration, onDone]);

  return (
    <div className="h-0.5 w-full overflow-hidden rounded-full bg-gold/15">
      <motion.div
        className="h-full rounded-full bg-gold"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0 }}
      />
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Slide animation variants
// ───────────────────────────────────────────────────────────
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
};

// ───────────────────────────────────────────────────────────
// Main Component
// ───────────────────────────────────────────────────────────
export default function TestimonialsSection() {
  const { navigate } = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const isPausedRef = useRef(false);

  const [[current, direction], setCurrent] = useState<[number, number]>([0, 0]);
  const [isPaused, setIsPaused] = useState(false);

  // Stable callback for progress bar completion
  const advanceCallback = useCallback(() => {
    if (!isPausedRef.current) {
      setCurrent(([prev]) => [prev + 1, 1]);
    }
  }, []);

  // Sync ref with state
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Wrap index around
  const index = current % TESTIMONIALS.length;
  const paginate = useCallback(
    (dir: number) => {
      setCurrent(([prev]) => [prev + dir, dir]);
    },
    [],
  );

  // Touch / swipe handler
  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = 50;
      if (info.offset.x < -threshold) paginate(1);
      else if (info.offset.x > threshold) paginate(-1);
    },
    [paginate],
  );

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Decorative gold elements in the background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #B5892E 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        {/* Decorative gold circles */}
        <div className="absolute left-[10%] top-[20%] h-40 w-40 rounded-full border border-gold/[0.04]" />
        <div className="absolute right-[15%] bottom-[15%] h-56 w-56 rounded-full border border-gold/[0.03]" />
        <div className="absolute left-[60%] top-[10%] h-20 w-20 rounded-full border border-gold/[0.05]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Témoignages"
          title="Ils nous font confiance"
        />

        {/* Decorative marquee of trust dots */}
        <div className="mb-14 flex items-center justify-center gap-3 overflow-hidden">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-2 w-2 rounded-full bg-gold/25"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
          <div className="mx-2 h-px w-12 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/30">
            <Star className="h-3 w-3 text-gold/60" />
          </div>
          <div className="mx-2 h-px w-12 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={`end-${i}`}
              className="h-2 w-2 rounded-full bg-gold/25"
              style={{ animationDelay: `${(i + 7) * 0.15}s` }}
            />
          ))}
        </div>

        {/* Carousel Container */}
        <div ref={sectionRef}>
          <div
            className="relative mx-auto max-w-3xl"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Left Arrow — desktop only, visible on hover */}
            <button
              onClick={() => paginate(-1)}
              className="absolute -left-2 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-gold/60 hover:bg-white hover:shadow-md xl:flex"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft className="h-5 w-5 text-gold" />
            </button>

            {/* Right Arrow — desktop only, visible on hover */}
            <button
              onClick={() => paginate(1)}
              className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-gold/60 hover:bg-white hover:shadow-md xl:flex"
              aria-label="Témoignage suivant"
            >
              <ChevronRight className="h-5 w-5 text-gold" />
            </button>

            {/* Slide Area */}
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.25 },
                }}
                drag={isInView ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={handleDragEnd}
                className="cursor-grab active:cursor-grabbing"
              >
                <TestimonialCard testimonial={TESTIMONIALS[index]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators with progress bars */}
          <div className="mt-10 flex items-center justify-center gap-6">
            {TESTIMONIALS.map((_, i) => {
              const isActive = i === index;
              return (
                <button
                  key={i}
                  onClick={() => setCurrent([i, i > index ? 1 : -1])}
                  className="group flex flex-col items-center gap-1.5"
                  aria-label={`Aller au témoignage ${i + 1}`}
                >
                  <span
                    className={`block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'scale-125 bg-gold shadow-[0_0_8px_rgba(181,137,46,0.4)]'
                        : 'bg-gold/30 group-hover:bg-gold/50'
                    }`}
                  />
                  <div className="w-8">
                    {isActive && (
                      <ProgressBar
                        active={!isPaused}
                        duration={PROGRESS_DURATION}
                        onDone={advanceCallback}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile arrow row */}
          <div className="mt-6 flex items-center justify-center gap-4 xl:hidden">
            <button
              onClick={() => paginate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-white/80 transition-all duration-300 hover:border-gold/50 hover:bg-white"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft className="h-4 w-4 text-gold" />
            </button>
            <span className="text-xs font-medium tracking-wide text-muted-foreground/60">
              {index + 1} / {TESTIMONIALS.length}
            </span>
            <button
              onClick={() => paginate(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-white/80 transition-all duration-300 hover:border-gold/50 hover:bg-white"
              aria-label="Témoignage suivant"
            >
              <ChevronRight className="h-4 w-4 text-gold" />
            </button>
          </div>
        </div>

        {/* Centered CTA */}
        <AnimatedSection delay={1} className="mt-14 text-center">
          <button
            onClick={() => navigate('contact')}
            className="btn-sweep btn-ripple inline-flex items-center gap-2 rounded-lg bg-gold px-8 py-4 text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg"
          >
            Prenez rendez-vous
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// Single Testimonial Card
// ───────────────────────────────────────────────────────────
function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof TESTIMONIALS)[number];
}) {
  return (
    <div className="card-gold-glow group relative mx-4 flex flex-col overflow-hidden rounded-xl border border-gold/15 bg-white p-6 transition-all duration-300 md:p-10">
      {/* Subtle gold glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: 'inset 0 0 60px rgba(181, 137, 46, 0.04)',
        }}
      />

      {/* Gold accent line at top */}
      <div className="absolute left-0 top-0 h-0.5 w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      {/* Decorative quote mark */}
      <GoldQuoteIcon className="pointer-events-none absolute right-6 top-6 h-10 w-10 text-gold/[0.08] md:right-8 md:top-8 md:h-14 md:w-14" />

      <div className="relative flex flex-1 flex-col">
        {/* Star rating */}
        <div className="mb-6 flex gap-1">
          {Array.from({ length: testimonial.rating }).map((_, starIdx) => (
            <Star
              key={starIdx}
              className="h-4 w-4 fill-gold text-gold"
            />
          ))}
        </div>

        {/* Quote in italic serif */}
        <blockquote className="flex-1">
          <p className="font-serif text-base leading-relaxed italic text-foreground/80 md:text-lg md:leading-relaxed">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
        </blockquote>

        {/* Separator */}
        <div className="my-6 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

        {/* Context */}
        <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
          {testimonial.context}
        </p>

        {/* Anonymous label with gold left border */}
        <div className="border-l-2 border-l-gold/60 pl-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold/80">
            Client anonymisé
          </p>
        </div>
      </div>
    </div>
  );
}
