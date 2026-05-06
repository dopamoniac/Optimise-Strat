'use client';

import { motion } from 'framer-motion';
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
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const EXPERTISE_AREAS: Array<{ icon: React.ComponentType<{ className?: string }>; title: string; description: string }> = [
  {
    icon: Building2,
    title: 'Immobilier',
    description: "Structuration et optimisation fiscale pour les opérations immobilières, de l'acquisition à la revente.",
  },
  {
    icon: Shield,
    title: 'Courtage et assurance',
    description: "Intermédiation en assurance et courtage pour protéger vos actifs et vos opérations.",
  },
  {
    icon: Briefcase,
    title: "Gestion d'entreprise",
    description: "Accompagnement stratégique pour la gestion, le développement et la structuration de votre activité.",
  },
  {
    icon: Landmark,
    title: 'Intermédiation bancaire',
    description: "Ouverture de comptes bancaires professionnels et accompagnement dans vos démarches financières.",
  },
  {
    icon: Network,
    title: "Structuration d'entreprise",
    description: "Architecture juridique sur mesure : holding, groupe, multi-sociétés et optimisation fiscale légale.",
  },
  {
    icon: Globe,
    title: 'Développement international',
    description: "Déploiement à l'international avec des structures cohérentes dans les juridictions stratégiques.",
  },
];

const APPROACH_ITEMS = [
  {
    icon: Handshake,
    title: 'Partenaire stratégique, pas prestataire',
    description: "Nous nous investissons dans votre réussite. Notre relation va au-delà d'une simple prestation de service.",
  },
  {
    icon: Eye,
    title: 'Vision transversale fiscale, juridique, business',
    description: "Nous intégrons toutes les dimensions de votre situation pour concevoir des architectures globales et cohérentes.",
  },
  {
    icon: Scale,
    title: 'Conformité prioritaire',
    description: "Chaque stratégie est conçue dans le strict respect du cadre légal applicable. La conformité est un avantage compétitif.",
  },
  {
    icon: Clock,
    title: 'Accompagnement long terme',
    description: "Un engagement sur 24 mois minimum pour assurer la pérennité et l'adaptation de votre structure.",
  },
  {
    icon: UserCheck,
    title: 'Interlocuteur unique',
    description: "Un consultant dédié qui coordonne l'ensemble des intervenants et pilote votre dossier de bout en bout.",
  },
];

function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-background" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-gold-light text-sm tracking-[0.3em] uppercase mb-4 font-light"
        >
          OPTIMISE Strategy
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight"
        >
          {title}
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-20 h-[1px] mx-auto mb-6 bg-gradient-to-r from-transparent via-gold to-transparent"
        />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/60 text-lg max-w-2xl mx-auto font-light leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="À propos"
        subtitle="Une vision transversale : business, fiscalité, juridique et finance"
      />

      {/* Notre vision */}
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
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">Notre vision</p>
            <div className="w-12 h-[1px] mx-auto mb-8 bg-gradient-to-r from-transparent via-gold to-transparent" />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            custom={1}
          >
            <p className="font-serif text-2xl sm:text-3xl text-foreground leading-relaxed mb-8 tracking-tight">
              OPTIMISE Strategy est un cabinet de conseil stratégique spécialisé dans la structuration
              d&apos;entreprises et l&apos;optimisation fiscale légale.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Nous accompagnons les entrepreneurs ambitieux dans la construction d&apos;architectures
              juridiques et fiscales sur mesure. Notre approche repose sur une vision transversale qui
              intègre les dimensions fiscales, juridiques, bancaires et business pour concevoir des
              solutions cohérentes, légales et pérennes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Editorial Divider */}
      <div className="editorial-divider max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-gold text-xs">◆</span>
      </div>

      {/* Nos domaines d'expertise */}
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
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">Expertise</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4">
              Nos domaines d&apos;expertise
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
              Une gamme complète de services pour répondre à l&apos;ensemble des enjeux stratégiques des entrepreneurs.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {EXPERTISE_AREAS.map((area, i) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  variants={fadeUp}
                  custom={i}
                  className="card-gold-glow group bg-white border border-border/50 rounded-sm p-6 hover:border-gold/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-sm bg-gold-muted/50 flex items-center justify-center mb-5 group-hover:bg-gold/10 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-3">{area.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed font-light">{area.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Notre approche */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">Différenciateurs</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4">Notre approche</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
              Ce qui fait d&apos;OPTIMISE Strategy un partenaire unique pour les entrepreneurs ambitieux.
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
                <motion.div key={item.title} variants={fadeUp} custom={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center mt-1">
                    <Icon className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Compliance Disclaimer */}
      <section className="py-16">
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
                  Les informations présentées sur ce site sont fournies à titre informatif. Les
                  stratégies évoquées doivent être analysées au regard de la situation personnelle,
                  fiscale et juridique de chaque client. Lorsque nécessaire, OPTIMISE Strategy
                  coordonne l&apos;intervention de professionnels habilités.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
