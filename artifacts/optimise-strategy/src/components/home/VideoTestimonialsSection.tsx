'use client';

import { useState } from 'react';
import { motion , type Variants} from 'framer-motion';
import { CirclePlay, ArrowRight } from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

// ───────────────────────────────────────────────────────────
// Video testimonial data
// ───────────────────────────────────────────────────────────
const VIDEO_TESTIMONIALS = [
  {
    name: 'Marie L.',
    role: 'PDG, TechStart SAS',
    quote:
      "OPTIMISE Strategy a transformé notre structuration fiscale. Nous avons économisé plus de 150K€ la première année.",
    duration: '2:30',
  },
  {
    name: 'Thomas B.',
    role: 'Fondateur, InvestGroup',
    quote:
      'Un accompagnement sur mesure et une vision long terme que l\'on ne trouve nulle part ailleurs.',
    duration: '3:15',
  },
  {
    name: 'Sophie M.',
    role: 'Directrice, MedConsult',
    quote:
      "Grâce à leur expertise internationale, nous avons pu déployer nos activités dans 3 pays en toute conformité.",
    duration: '1:45',
  },
];

// ───────────────────────────────────────────────────────────
// Framer Motion stagger variants
// ───────────────────────────────────────────────────────────
const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUpCard: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ───────────────────────────────────────────────────────────
// Single Video Testimonial Card
// ───────────────────────────────────────────────────────────
function VideoTestimonialCard({
  testimonial,
}: {
  testimonial: (typeof VIDEO_TESTIMONIALS)[number];
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={fadeUpCard}
      className="glass-card card-hover-lift group flex flex-col overflow-hidden rounded-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Video thumbnail placeholder */}
      <div className="relative aspect-video w-full bg-charcoal">
        {/* Decorative subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-graphite to-charcoal opacity-80" />

        {/* Decorative gold grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(181,137,46,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(181,137,46,0.5) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Play button centered */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#b8b8b8]">
          {/* Outer pulse ring */}
          <motion.div
            animate={isHovered ? { scale: 1.3, opacity: 0 } : { scale: 1, opacity: 0.4 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute h-20 w-20 md:h-24 md:w-24 rounded-full border-2 border-gold/40"
          />
          {/* Middle pulse ring */}
          <motion.div
            animate={isHovered ? { scale: 1.2, opacity: 0 } : { scale: 1, opacity: 0.25 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute h-24 w-24 md:h-28 md:w-28 rounded-full border border-gold/30"
          />
          {/* Gold ring behind button */}
          <motion.div
            animate={isHovered ? { scale: 1.15 } : { scale: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-16 w-16 md:h-20 md:w-20 rounded-full play-button-pulse"
            style={{
              background: 'conic-gradient(from 0deg, rgba(181,137,46,0.5), rgba(214,183,106,0.2), rgba(181,137,46,0.5))',
            }}
          />
          {/* Main play button */}
          <motion.div
            animate={isHovered ? { scale: 1.12 } : { scale: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold/90 shadow-lg shadow-gold/20 md:h-20 md:w-20 z-10"
          >
            <CirclePlay className="h-8 w-8 text-charcoal md:h-10 md:w-10" />
          </motion.div>
        </div>

        {/* Duration badge */}
        <div className="absolute right-3 top-3 rounded-md bg-black/60 px-2 py-1 text-xs font-medium tracking-wide text-white/90 backdrop-blur-sm">
          {testimonial.duration}
        </div>
      </div>
      {/* Content below thumbnail */}
      <div className="flex flex-1 flex-col p-5 md:p-6 border-t-[#c7a354] border-r-[#c7a354] border-b-[#c7a354] border-l-[#c7a354] border-t-[1px] border-r-[1px] border-b-[1px] border-l-[1px] rounded-tl-[8px] rounded-tr-[8px] rounded-br-[8px] rounded-bl-[8px] bg-[#b99434]">
        {/* Client name — serif */}
        <h3 className="font-serif text-lg font-semibold text-foreground">
          {testimonial.name}
        </h3>
        {/* Role / company */}
        <p className="mt-0.5 text-xs tracking-wide text-muted-foreground">
          {testimonial.role}
        </p>

        {/* Separator */}
        <div className="my-3 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

        {/* Quote */}
        <p className="flex-1 text-sm leading-relaxed text-foreground/70">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────
// Main Component
// ───────────────────────────────────────────────────────────
export default function VideoTestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-gold-subtle py-24 md:py-32">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #B5892E 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute left-[5%] top-[10%] h-48 w-48 rounded-full border border-gold/[0.04]" />
        <div className="absolute bottom-[20%] right-[8%] h-64 w-64 rounded-full border border-gold/[0.03]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <RevealOnScroll className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Témoignages vidéo
          </span>
          <h2 className="heading-glow font-serif text-3xl font-light leading-tight text-foreground md:text-4xl lg:text-5xl">
            Ce que disent nos clients
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-gold/40" />
        </RevealOnScroll>

        {/* Cards grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {VIDEO_TESTIMONIALS.map((testimonial) => (
            <VideoTestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </motion.div>

        {/* CTA link */}
        <RevealOnScroll delay={0.4} className="mt-12 text-center">
          <a
            href="#etudes-de-cas"
            className="link-underline-gold animated-underline inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-light"
          >
            Voir tous les témoignages
            <ArrowRight className="h-4 w-4" />
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
