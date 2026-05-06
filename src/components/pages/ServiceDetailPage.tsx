'use client';

import { motion } from 'framer-motion';
import {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  Check,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES } from '@/lib/constants';
import { useRouter } from '@/lib/router';

const ICON_MAP: Record<string, LucideIcon> = {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
};

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.08 },
  }),
};

function SectionDivider() {
  return (
    <div className="py-12 flex items-center justify-center">
      <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
    </div>
  );
}

interface ServiceDetailPageProps {
  slug: string;
}

export default function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const { navigate, goBack } = useRouter();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="font-serif text-4xl text-foreground">Service introuvable</h1>
          <p className="mt-4 text-muted-foreground">
            Le service que vous recherchez n&apos;existe pas.
          </p>
          <button
            onClick={goBack}
            className="mt-8 inline-flex items-center gap-2 text-gold font-medium hover:gap-3 transition-all"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            <span>Retour</span>
          </button>
        </div>
      </main>
    );
  }

  const IconComponent = ICON_MAP[service.icon] || Building2;

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 sm:py-32 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold-muted/40 to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gold-muted/60 mb-6">
              <IconComponent className="w-8 h-8 text-gold" />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-foreground tracking-tight">
              {service.title}
            </h1>
            <p className="mt-4 text-lg text-gold font-medium">{service.subtitle}</p>
            <div className="mt-8 mx-auto w-24 h-px bg-gold" />
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Pour qui */}
        <motion.section
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-6">
            Pour qui
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
            {service.who}
          </p>
        </motion.section>

        <SectionDivider />

        {/* Problèmes résolus */}
        <motion.section
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-6">
            Problèmes résolus
          </h2>
          <ul className="space-y-4">
            {service.problems.map((problem, idx) => (
              <motion.li
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="flex items-start gap-3"
              >
                <span className="flex-shrink-0 w-2 h-2 rounded-full bg-gold mt-2" />
                <span className="text-muted-foreground leading-relaxed">{problem}</span>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        <SectionDivider />

        {/* Notre approche */}
        <motion.section
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-6">
            Notre approche
          </h2>
          <ul className="space-y-4">
            {service.whatWeDo.map((item, idx) => (
              <motion.li
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="flex items-start gap-3"
              >
                <Check className="flex-shrink-0 w-5 h-5 text-gold mt-0.5" />
                <span className="text-muted-foreground leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        <SectionDivider />

        {/* Notre processus */}
        <motion.section
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-6">
            Notre processus
          </h2>
          <div className="space-y-0">
            {service.process.map((step, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="flex items-start gap-4"
              >
                <div className="flex flex-col items-center">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                    <span className="text-xs font-semibold text-gold">{idx + 1}</span>
                  </div>
                  {idx < service.process.length - 1 && (
                    <div className="w-px h-8 bg-gold/20 my-1" />
                  )}
                </div>
                <p className="text-muted-foreground leading-relaxed pb-6">{step}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <SectionDivider />

        {/* Livrables */}
        <motion.section
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-6">
            Livrables
          </h2>
          <ul className="space-y-3">
            {service.deliverables.map((item, idx) => (
              <motion.li
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="flex items-center gap-3"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-gold-light" />
                <span className="text-muted-foreground">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        <SectionDivider />

        {/* Compliance Note */}
        <motion.section
          custom={5}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <div className="bg-gold-muted/30 border border-gold/20 rounded-xl p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <FileCheck className="flex-shrink-0 w-5 h-5 text-gold mt-0.5" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.complianceNote}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Final CTA */}
        <motion.section
          custom={6}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
          className="pt-12"
        >
          <div className="text-center bg-card border border-border rounded-xl p-10 sm:p-14">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
              Discutons de votre projet
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Chaque situation est unique. Contactez-nous pour un premier échange
              confidentiel sur vos besoins et objectifs.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep"
            >
              Prendre rendez-vous
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
