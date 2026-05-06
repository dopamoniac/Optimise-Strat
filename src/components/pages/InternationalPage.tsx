'use client';

import { motion } from 'framer-motion';
import { Shield, ArrowRight } from 'lucide-react';
import { JURISDICTIONS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Group jurisdictions by region for display
const REGIONS = [
  {
    id: 'europe',
    label: 'Europe',
    slugs: [
      'france',
      'luxembourg',
      'bulgarie',
      'roumanie',
      'pologne',
      'chypre',
      'estonie',
    ],
  },
  {
    id: 'moyen-orient',
    label: 'Moyen-Orient',
    slugs: ['dubai'],
  },
  {
    id: 'amerique',
    label: 'Amérique',
    slugs: ['etats-unis'],
  },
  {
    id: 'asie',
    label: 'Asie',
    slugs: ['hong-kong', 'singapour'],
  },
];

function PageHero({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative py-24 sm:py-32 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gold-muted/40 to-transparent pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-foreground tracking-tight">
            {title}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            {subtitle}
          </p>
          <div className="mt-8 mx-auto w-24 h-px bg-gold" />
        </motion.div>
      </div>
    </section>
  );
}

function JurisdictionCard({
  jurisdiction,
}: {
  jurisdiction: (typeof JURISDICTIONS)[number];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="bg-card border border-border rounded-xl p-6 sm:p-8 card-gold-glow"
    >
      {/* Flag + Name */}
      <div className="flex items-center gap-3 mb-5">
        <span className="text-3xl">{jurisdiction.flag}</span>
        <h3 className="font-serif text-xl sm:text-2xl text-foreground">
          {jurisdiction.name}
        </h3>
      </div>

      {/* Strategic use */}
      <div className="mb-5">
        <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
          Usage stratégique
        </h4>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {jurisdiction.strategicUse}
        </p>
      </div>

      {/* Ideal profile */}
      <div className="mb-5">
        <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
          Profil idéal
        </h4>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {jurisdiction.idealProfile}
        </p>
      </div>

      {/* Advantages */}
      <div className="mb-5">
        <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-3">
          Avantages
        </h4>
        <ul className="space-y-2">
          {jurisdiction.advantages.map((adv, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              <span className="text-muted-foreground">{adv}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Compliance */}
      <div className="bg-gold-muted/30 border border-gold/15 rounded-lg p-4">
        <div className="flex items-start gap-2">
          <Shield className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {jurisdiction.compliance}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function InternationalPage() {
  const { navigate } = useRouter();

  return (
    <main className="min-h-screen">
      <PageHero
        title="Déploiement international"
        subtitle="Des architectures cohérentes dans les juridictions stratégiques"
      />

      {/* Important Disclaimer */}
      <section className="pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gold-muted/30 border border-gold/20 rounded-xl p-6 sm:p-8"
          >
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Nous recommandons une juridiction uniquement lorsqu&apos;elle
                est cohérente avec votre activité, votre résidence, vos flux et
                vos objectifs.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Region Tabs */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="europe" className="w-full">
            <TabsList className="mb-8 sm:mb-12 flex flex-wrap gap-2 bg-transparent h-auto p-0">
              {REGIONS.map((region) => (
                <TabsTrigger
                  key={region.id}
                  value={region.id}
                  className="data-[state=active]:bg-gold/10 data-[state=active]:text-gold data-[state=active]:border-gold/30 border border-border rounded-lg px-5 py-2.5 text-sm font-medium text-muted-foreground transition-all"
                >
                  {region.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {REGIONS.map((region) => (
              <TabsContent key={region.id} value={region.id}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {region.slugs
                    .map((slug) =>
                      JURISDICTIONS.find((j) => j.slug === slug)
                    )
                    .filter(Boolean)
                    .map((jurisdiction) => (
                      <JurisdictionCard
                        key={jurisdiction!.slug}
                        jurisdiction={jurisdiction!}
                      />
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="text-center bg-card border border-border rounded-xl p-10 sm:p-14"
          >
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
              Discutons de votre stratégie internationale
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Un déploiement international doit être cohérent et conforme.
              Contactez-nous pour une analyse de votre situation.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep"
            >
              Demander une analyse
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
