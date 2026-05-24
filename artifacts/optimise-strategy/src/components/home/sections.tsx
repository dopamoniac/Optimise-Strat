'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  Scale,
  LayoutDashboard,
  ShieldCheck,
  UserCheck,
  Clock,
  Award,
} from 'lucide-react';
import { TRUST_BADGES } from '@/lib/constants';

// ───────────────────────────────────────────────────────────
// Icon mapping
// ───────────────────────────────────────────────────────────
export const ICON_MAP: Record<string, React.ElementType> = {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  Scale,
  LayoutDashboard,
  ShieldCheck,
  UserCheck,
  Clock,
  Award,
};

// ───────────────────────────────────────────────────────────
// Animation variants
// ───────────────────────────────────────────────────────────
export const fadeUp: Variants = {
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

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.7, ease: 'easeOut', delay: i * 0.08 },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// ───────────────────────────────────────────────────────────
// Key Figures data
// ───────────────────────────────────────────────────────────
export const KEY_FIGURES = [
  { value: 12, suffix: '', label: 'Juridictions stratégiques' },
  { value: 24, suffix: ' mois', label: 'Accompagnement minimum' },
  { value: 8, suffix: '', label: "Domaines d'expertise" },
  { value: 100, suffix: ' %', label: 'Approche légale et conforme' },
];

// ───────────────────────────────────────────────────────────
// Trust Modules data
// ───────────────────────────────────────────────────────────
export const TRUST_MODULES = [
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

// ───────────────────────────────────────────────────────────
// FAQ Items data
// ───────────────────────────────────────────────────────────
export const FAQ_ITEMS = [
  {
    question: "Quels types d'entrepreneurs accompagnez-vous ?",
    answer:
      "Nous accompagnons les entrepreneurs ambitieux, dirigeants de PME et startups, investisseurs et professionnels libéraux souhaitant structurer ou optimiser leur activité en France et à l'international.",
  },
  {
    question: "Combien de temps dure un accompagnement type ?",
    answer:
      "Notre accompagnement minimum est de 24 mois. Cette durée nous permet de mettre en place les structures, d'assurer leur bon fonctionnement et d'ajuster la stratégie si nécessaire.",
  },
  {
    question: "Intervenez-vous uniquement en France ?",
    answer:
      "Non, nous intervenons dans 12 juridictions à travers le monde. Notre force est de concevoir des architectures internationales cohérentes, avec un pilotage centralisé depuis Londres & Nice.",
  },
  {
    question: "Comment se déroule un audit stratégique ?",
    answer:
      "L'audit stratégique comprend une analyse approfondie de votre situation personnelle, fiscale, juridique et professionnelle. Nous identifions les leviers d'optimisation et vous présentons un plan d'action concret.",
  },
  {
    question: "Vos stratégies sont-elles conformes à la législation ?",
    answer:
      "Absolument. La conformité est au cœur de notre approche. Toutes nos architectures respectent le cadre légal français et international applicable. Nous ne pratiquons aucune solution offshore non conforme.",
  },
  {
    question: "Quelle est la différence avec un cabinet d'avocats ou un expert-comptable ?",
    answer:
      "Nous ne sommes ni un cabinet d'avocats ni un expert-comptable. Nous sommes un partenaire stratégique qui coordonne l'ensemble des intervenants. Notre vision transversale (fiscal, juridique, business) fait toute la différence.",
  },
];

// Re-export TRUST_BADGES for convenience
export { TRUST_BADGES };

// ───────────────────────────────────────────────────────────
// Counter animation hook
// ───────────────────────────────────────────────────────────
export function useCounter(end: number, duration: number = 1.5, shouldStart: boolean = false) {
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

// Format number with thousand separator (e.g., 1500 → "1 500")
export function formatNumber(num: number): string {
  return num.toLocaleString('fr-FR');
}

// ───────────────────────────────────────────────────────────
// Reusable: Section wrapper with in-view animation
// ───────────────────────────────────────────────────────────
export function AnimatedSection({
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
export function SectionHeader({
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
      {/* Eyebrow with flanking rules */}
      <div className="mb-8 flex items-center justify-center gap-4">
        <div
          className="h-px w-10"
          style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.5))' }}
        />
        <span className="text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] text-gold">
          {label}
        </span>
        <div
          className="h-px w-10"
          style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.5))' }}
        />
      </div>
      <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl lg:text-5xl font-extrabold text-center text-[#b8922a]">
        {title}
      </h2>
    </motion.div>
  );
}
