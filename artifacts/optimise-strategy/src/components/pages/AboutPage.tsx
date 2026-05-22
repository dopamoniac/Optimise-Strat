'use client';

import { useRef, useCallback } from 'react';
import { motion , type Variants} from 'framer-motion';
import {
  Eye,
  Target,
  Handshake,
  Scale,
  Clock,
  UserCheck,
  Building2,
  TrendingUp,
  Landmark,
  Briefcase,
  Globe,
  Shield,
  Network,
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const EXPERTISE_AREAS: Array<{
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}> = [
  {
    icon: Building2,
    title: 'Immobilier',
    description:
      "Structuration et optimisation fiscale pour les opérations immobilières, de l'acquisition à la revente.",
  },
  {
    icon: Shield,
    title: 'Courtage et assurance',
    description:
      "Intermédiation en assurance et courtage pour protéger vos actifs et vos opérations.",
  },
  {
    icon: Briefcase,
    title: "Gestion d'entreprise",
    description:
      "Accompagnement stratégique pour la gestion, le développement et la structuration de votre activité.",
  },
  {
    icon: Landmark,
    title: 'Intermédiation bancaire',
    description:
      "Ouverture de comptes bancaires professionnels et accompagnement dans vos démarches financières.",
  },
  {
    icon: Network,
    title: "Structuration d'entreprise",
    description:
      "Architecture juridique sur mesure : holding, groupe, multi-sociétés et optimisation fiscale légale.",
  },
  {
    icon: Globe,
    title: 'Développement international',
    description:
      "Déploiement à l'international avec des structures cohérentes dans les juridictions stratégiques.",
  },
];

const APPROACH_ITEMS = [
  {
    icon: Handshake,
    title: 'Partenaire stratégique, pas prestataire',
    description:
      "Nous nous investissons dans votre réussite. Notre relation va au-delà d'une simple prestation de service.",
  },
  {
    icon: Eye,
    title: 'Vision transversale fiscale, juridique, business',
    description:
      "Nous intégrons toutes les dimensions de votre situation pour concevoir des architectures globales et cohérentes.",
  },
  {
    icon: Scale,
    title: 'Conformité prioritaire',
    description:
      "Chaque stratégie est conçue dans le strict respect du cadre légal applicable. La conformité est un avantage compétitif.",
  },
  {
    icon: Clock,
    title: 'Accompagnement long terme',
    description:
      "Un engagement sur 24 mois minimum pour assurer la pérennité et l'adaptation de votre structure.",
  },
  {
    icon: UserCheck,
    title: 'Interlocuteur unique',
    description:
      "Un consultant dédié qui coordonne l'ensemble des intervenants et pilote votre dossier de bout en bout.",
  },
];

const KEY_STATS = [
  { value: 'Depuis 2004', label: "Années d'expertise", icon: Award },
  { value: '500+', label: 'Structures créées', icon: Building2 },
  { value: '12', label: 'Juridictions', icon: Globe },
  { value: '24 mois', label: 'Accompagnement minimum', icon: Target },
];

const TEAM_MEMBERS = [
  { name: 'Alexandre Dupont', role: 'Fondateur & Directeur Général', bio: "Plus de 20 ans d'expérience en structuration fiscale et juridique.", initials: 'AD' },
  { name: 'Marie Laurent', role: 'Directrice Associée', bio: 'Spécialiste en déploiement international et droit des sociétés.', initials: 'ML' },
  { name: 'Thomas Bernard', role: 'Consultant Senior', bio: 'Expert en optimisation fiscale et holdings.', initials: 'TB' },
  { name: 'Sophie Moreau', role: 'Chargée de Clientèle', bio: 'Accompagnement personnalisé et coordination des dossiers.', initials: 'SM' },
];

const TIMELINE = [
  { year: '2004', title: 'Création', description: "Fondation d'OPTIMISE Strategy à Paris." },
  { year: '2008', title: 'Premier holding', description: 'Mise en place de la première structure de groupe.' },
  { year: '2012', title: 'Expansion européenne', description: 'Ouverture de bureaux au Luxembourg.' },
  { year: '2016', title: '500+ structures', description: 'Capacité franchie : plus de 500 structures créées.' },
  { year: '2019', title: 'International', description: 'Déploiement au Moyen-Orient et en Asie.' },
  { year: '2024', title: "20 ans d'expertise", description: "Deux décennies d'accompagnement entrepreneurial." },
];

function TimelineScroller() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = useCallback((direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 220;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  }, []);

  return (
    <div className="relative">
      {/* Scrollable container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin"
        style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(191,155,48,0.3) transparent' }}
      >
        {TIMELINE.map((item, i) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="flex-shrink-0 w-48 snap-center"
          >
            {/* Vertical timeline line + dot */}
            <div className="relative flex flex-col items-center">
              <div className="w-14 h-14 rounded-full border-2 border-gold/50 bg-card flex items-center justify-center shadow-sm mb-3">
                <span className="font-serif text-sm text-gold font-semibold">
                  {item.year}
                </span>
              </div>
              <div className="w-[1px] h-4 mb-3 bg-gradient-to-b from-gold/40 to-transparent" />
              <h3 className="font-serif text-base text-foreground mb-1 text-center">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed font-light text-center">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Navigation arrows */}
      <div className="flex items-center justify-center gap-4 mt-4">
        <button
          onClick={() => scroll('left')}
          className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center hover:border-gold/60 hover:bg-gold/5 transition-all duration-300"
          aria-label="Défiler à gauche"
        >
          <ChevronLeft className="w-4 h-4 text-gold" />
        </button>
        <div className="w-16 h-[1px] bg-gradient-to-r from-gold/20 via-gold/40 to-gold/20" />
        <button
          onClick={() => scroll('right')}
          className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center hover:border-gold/60 hover:bg-gold/5 transition-all duration-300"
          aria-label="Défiler à droite"
        >
          <ChevronRight className="w-4 h-4 text-gold" />
        </button>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div className="min-h-screen bg-background">
      {/* ===== PREMIUM HERO BANNER WITH VIDEO ===== */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/videos/about-hero.mp4" type="video/mp4" />
          </video>
          {/* Dark overlays for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/65 to-charcoal/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-charcoal/50" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Decorative gold line accents */}
        <div className="pointer-events-none absolute inset-0 z-[1]">
          <div className="absolute left-0 top-[30%] h-px w-full bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
          <div className="absolute left-0 top-[70%] h-px w-full bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        </div>

        {/* Gold corner accents */}
        <div className="pointer-events-none absolute inset-0 z-[1]">
          <div className="absolute left-6 top-6 hidden lg:block">
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none" className="opacity-25">
              <path d="M0 0 L50 0 L50 1.5 L1.5 L1.5 L50 1.5 L50 50 L0 50 Z" fill="#B5892E" />
            </svg>
          </div>
          <div className="absolute bottom-6 right-6 hidden lg:block">
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none" className="opacity-25">
              <path d="M50 50 L0 50 L0 48.5 L48.5 48.5 L48.5 0 L50 0 Z" fill="#B5892E" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 sm:py-28">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="gold-shimmer text-gold text-sm tracking-[0.3em] uppercase mb-6 font-semibold inline-block rounded-sm border border-gold/20 bg-charcoal/40 px-4 py-1.5 backdrop-blur-md"
          >
            OPTIMISE Strategy
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-7xl text-white mb-6 sm:mb-8 tracking-tight text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
          >
            À propos
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-24 h-[1px] mx-auto mb-8 bg-gradient-to-r from-transparent via-gold to-transparent"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-ivory/80 text-lg sm:text-xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
          >
            Une vision transversale : business, fiscalité, juridique et finance
          </motion.p>
        </div>
      </section>

      {/* ===== NOS CHIFFRES ===== */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
          >
            {KEY_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  custom={i}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <p className="font-serif text-2xl sm:text-3xl text-gold-gradient font-semibold mb-2">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-sm font-light tracking-wide">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Editorial Divider */}
      <div className="editorial-divider max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-gold text-xs">◆</span>
      </div>

      {/* ===== NOTRE VISION ===== */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            custom={0}
            className="text-center"
          >
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
              Notre vision
            </p>
            <div className="w-12 h-[1px] mx-auto mb-8 bg-gradient-to-r from-transparent via-gold to-transparent" />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            custom={1}
          >
            <p className="font-serif text-2xl sm:text-3xl text-foreground leading-relaxed mb-8 tracking-tight text-center">
              OPTIMISE Strategy est un cabinet de conseil stratégique spécialisé
              dans la structuration d&apos;entreprises et l&apos;optimisation
              fiscale légale.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed text-center max-w-3xl mx-auto font-light">
              Nous accompagnons les entrepreneurs ambitieux dans la construction
              d&apos;architectures juridiques et fiscales sur mesure. Notre
              approche repose sur une vision transversale qui intègre les
              dimensions fiscales, juridiques, bancaires et business pour
              concevoir des solutions cohérentes, légales et pérennes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== NOTRE ENGAGEMENT ===== */}
      <section className="py-20 bg-gradient-gold-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            custom={0}
            className="relative border-l-2 border-gold pl-8 sm:pl-12 py-6 sm:py-8"
          >
            <div className="absolute -left-[9px] top-8 w-4 h-4 rounded-full bg-gold hidden sm:block" />
            <p className="font-serif text-xl sm:text-2xl text-foreground leading-relaxed italic mb-6">
              &ldquo;Notre engagement est de bâtir des architectures solides et
              légales qui protègent votre patrimoine tout en libérant votre
              potentiel de croissance. Chaque structure que nous concevons est
              pensée pour durer.&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-gold" />
              <p className="text-gold text-sm font-medium tracking-wide">
                OPTIMISE Strategy
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== NOS DOMAINES D'EXPERTISE ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
              Expertise
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4">
              Nos domaines d&apos;expertise
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
              Une gamme complète de services pour répondre à
              l&apos;ensemble des enjeux stratégiques des entrepreneurs.
            </p>
          </motion.div>

          <RevealOnScroll>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {EXPERTISE_AREAS.map((area, i) => {
              const Icon = area.icon;
              const number = String(i + 1).padStart(2, '0');
              return (
                <motion.div
                  key={area.title}
                  variants={fadeUp}
                  custom={i}
                  className="card-gold-glow group bg-card border border-border/50 rounded-sm p-6 sm:p-8 hover:border-gold/30 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Numbered prefix watermark */}
                  <span className="absolute top-4 right-5 font-serif text-5xl font-bold text-gold/[0.06] leading-none select-none">
                    {number}
                  </span>
                  <div className="relative">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full border border-gold/20 bg-gold-muted/30 flex items-center justify-center group-hover:border-gold/40 group-hover:bg-gold/10 transition-all duration-300">
                        <Icon className="w-5 h-5 text-gold" />
                      </div>
                      <span className="text-gold text-xs font-mono tracking-widest">
                        {number}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl text-foreground mb-3">
                      {area.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">
                      {area.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== NOTRE APPROCHE ===== */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
              Différenciateurs
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4">
              Notre approche
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
              Ce qui fait d&apos;OPTIMISE Strategy un partenaire unique pour les
              entrepreneurs ambitieux.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
          >
            {APPROACH_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  custom={i}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center mt-1">
                    <Icon className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ===== NOTRE ÉQUIPE ===== */}
      <section className="py-24 relative overflow-hidden">
        {/* Decorative background circles */}
        <div className="absolute top-10 left-[-60px] w-[200px] h-[200px] rounded-full border border-gold/[0.06] hidden lg:block" />
        <div className="absolute bottom-10 right-[-40px] w-[160px] h-[160px] rounded-full border border-gold/[0.08] hidden lg:block" />
        <div className="absolute top-1/2 left-[-100px] -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-gold/[0.04] hidden lg:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
              Notre équipe
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4">
              Les experts derrière votre réussite
            </h2>
            <div className="w-12 h-[1px] mx-auto bg-gradient-to-r from-transparent via-gold to-transparent" />
          </motion.div>

          <RevealOnScroll>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
            >
              {TEAM_MEMBERS.map((member, i) => (
                <motion.div
                  key={member.name}
                  variants={fadeUp}
                  custom={i}
                  className="card-luxury card-hover-lift bg-card border border-border/50 rounded-sm p-6 sm:p-8 text-center relative overflow-hidden group"
                >
                  {/* Subtle gold corner accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold/[0.04] to-transparent" />
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full border-2 border-gold/40 flex items-center justify-center mx-auto mb-5 bg-gradient-to-br from-ivory to-white group-hover:border-gold/60 transition-colors duration-500">
                      <span className="font-serif text-lg text-gold font-semibold">
                        {member.initials}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-gold text-sm font-medium tracking-wide mb-3">
                      {member.role}
                    </p>
                    <div className="w-8 h-[1px] mx-auto mb-3 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">
                      {member.bio}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== NOTRE HISTOIRE — INTERACTIVE TIMELINE ===== */}
      <section className="py-24 bg-gradient-gold-subtle relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
              Notre histoire
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4">
              20 ans d&apos;accompagnement
            </h2>
            <div className="w-12 h-[1px] mx-auto bg-gradient-to-r from-transparent via-gold to-transparent" />
          </motion.div>

          {/* Desktop: static horizontal timeline */}
          <div className="hidden lg:block">
            <RevealOnScroll>
              <div className="relative">
                {/* Gold gradient connecting line */}
                <div className="absolute top-8 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={stagger}
                  className="grid grid-cols-6 gap-4"
                >
                  {TIMELINE.map((item, i) => (
                    <motion.div
                      key={item.year}
                      variants={fadeUp}
                      custom={i}
                      className="relative text-center"
                    >
                      {/* Gold circle with year */}
                      <div className="relative z-10 w-16 h-16 rounded-full border-2 border-gold/50 bg-card flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <span className="font-serif text-sm text-gold font-semibold">
                          {item.year}
                        </span>
                      </div>
                      {/* Vertical gold connector */}
                      <div className="w-[1px] h-6 mx-auto mb-3 bg-gradient-to-b from-gold/40 to-transparent" />
                      <h3 className="font-serif text-base text-foreground mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-xs leading-relaxed font-light">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Mobile/Tablet: horizontal scroll timeline with arrows */}
          <div className="lg:hidden">
            <RevealOnScroll>
              <TimelineScroller />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeUp}
            custom={0}
            className="text-center bg-card border border-border/50 rounded-sm p-6 sm:p-10 md:p-14 relative overflow-hidden"
          >
            {/* Decorative corner circles */}
            <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full border border-gold/10" />
            <div className="absolute -bottom-12 -left-12 w-24 h-24 rounded-full border border-gold/[0.07]" />
            <div className="relative">
              <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
                Prenons contact
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
                Prêt à structurer votre projet ?
              </h2>
              <div className="w-12 h-[1px] mx-auto mb-6 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed font-light">
                Un premier audit stratégique permet d&apos;identifier les leviers
                d&apos;optimisation adaptés à votre situation personnelle et
                professionnelle.
              </p>
              <button
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-3 bg-charcoal hover:bg-graphite text-white px-8 py-3.5 rounded-sm text-sm font-medium transition-all duration-300 btn-sweep group"
              >
                Réserver un audit stratégique
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== COMPLIANCE DISCLAIMER ===== */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeUp}
            custom={0}
            className="bg-secondary/50 border border-border/30 rounded-sm p-6 sm:p-8"
          >
            <div className="flex items-start gap-3">
              <Scale className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">
                  Les informations présentées sur ce site sont fournies à titre
                  informatif. Les stratégies évoquées doivent être analysées au
                  regard de la situation personnelle, fiscale et juridique de
                  chaque client. Lorsque nécessaire, OPTIMISE Strategy coordonne
                  l&apos;intervention de professionnels habilités.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
