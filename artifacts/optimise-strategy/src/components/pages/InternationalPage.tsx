'use client';

import { useState, useCallback } from 'react';
import { motion , type Variants} from 'framer-motion';
import { Shield, ArrowRight, Check, Globe, MapPin, Clock, Users } from 'lucide-react';
import { JURISDICTIONS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { LuxurySectionDivider } from '@/components/ui/LuxurySectionDivider';

const REGIONS = [
  {
    id: 'europe',
    label: 'Europe',
    slugs: ['france', 'luxembourg', 'bulgarie', 'roumanie', 'pologne', 'chypre', 'estonie', 'andorre', 'portugal', 'espagne'],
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

const SUR_DEMANDE_TERRITORIES = [
  { flag: '🇲🇺', name: 'Île Maurice', region: 'Océan Indien', note: 'Résidence & holding' },
  { flag: '🇸🇨', name: 'Seychelles', region: 'Océan Indien', note: 'Structures offshore' },
  { flag: '🇲🇹', name: 'Malte', region: 'Méditerranée', note: 'Résidence & gaming' },
  { flag: '🇲🇨', name: 'Monaco', region: 'Méditerranée', note: 'Résidence fiscale' },
  { flag: '🇬🇬', name: 'Guernesey', region: 'Îles Anglo-Normandes', note: 'Holding & trust' },
  { flag: '🇯🇪', name: 'Jersey', region: 'Îles Anglo-Normandes', note: 'Holding & trust' },
  { flag: '🇮🇲', name: 'Île de Man', region: 'Îles Britanniques', note: 'Structures gaming' },
  { flag: '🇰🇾', name: 'Îles Caïmans', region: 'Caraïbes', note: 'Fonds & holding' },
  { flag: '🇧🇸', name: 'Bahamas', region: 'Caraïbes', note: 'Structures privées' },
  { flag: '🇻🇬', name: 'Îles Vierges Brit.', region: 'Caraïbes', note: 'Offshore classique' },
  { flag: '🇵🇦', name: 'Panama', region: 'Amérique Centrale', note: 'Structures privées' },
  { flag: '🇧🇿', name: 'Belize', region: 'Amérique Centrale', note: 'IBC & offshore' },
  { flag: '🇧🇭', name: 'Bahreïn', region: 'Golfe Persique', note: 'Zone franche' },
  { flag: '🇶🇦', name: 'Qatar', region: 'Golfe Persique', note: 'QFC & investissement' },
  { flag: '🇴🇲', name: 'Oman', region: 'Golfe Persique', note: 'Zone franche & résidence' },
  { flag: '🇲🇻', name: 'Maldives', region: 'Océan Indien', note: 'Résidence & tourisme' },
  { flag: '🇸🇲', name: 'Saint-Marin', region: 'Europe', note: 'Résidence & holding' },
  { flag: '🌐', name: 'Autres destinations', region: 'Monde entier', note: 'Sur étude de dossier' },
];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const STATS = [
  { number: '12', label: 'Juridictions', icon: Globe },
  { number: '4', label: 'Continents', icon: MapPin },
  { number: '3', label: 'Régions', icon: Users },
  { number: '24 mois', label: 'Accompagnement', icon: Clock },
];

const WHY_BENEFITS = [
  'Diversification fiscale',
  'Protection patrimoniale',
  'Accès aux marchés',
  'Optimisation des flux',
];

function StatCard({ number, label, icon: Icon }: (typeof STATS)[number]) {
  return (
    <motion.div
      variants={fadeInUp}
      className="relative text-center p-6 sm:p-8 rounded-xl border border-gold/15 backdrop-blur-sm group card-hover-lift bg-[#f7f7f7cc] border-t-[#dea91226] border-r-[#dea91226] border-b-[#dea91226] border-l-[#dea91226] border-t-[3px] border-r-[3px] border-b-[3px] border-l-[3px]"
    >
      {/* Gold corner accent */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold/40 rounded-tl-xl" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold/40 rounded-br-xl" />
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/10 mb-4 group-hover:bg-gold/20 transition-colors duration-300">
        <Icon className="w-5 h-5 text-gold" />
      </div>
      <div className="text-gold-gradient font-serif text-4xl sm:text-5xl font-light mb-2 counter-glow">
        {number}
      </div>
      <div className="uppercase tracking-widest font-medium text-[10px] text-center bg-[#f8f6f100] text-[#00000099]">
        {label}
      </div>
    </motion.div>
  );
}

function WhyInternationalCard() {
  return (
    <RevealOnScroll>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-3xl mx-auto card-gold-border"
      >
        <div className="relative bg-card rounded-xl p-8 sm:p-10">
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground text-center mb-2">
            Pourquoi l&apos;international&nbsp;?
          </h2>
          <p className="text-muted-foreground text-center text-sm mb-8 max-w-lg mx-auto leading-relaxed">
            Déployer une stratégie internationale vous permet de tirer parti
            d&apos;opportunités uniques de structuration et de croissance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_BENEFITS.map((benefit, idx) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -12 : 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.1 }}
                className="flex items-center gap-3 p-4 rounded-lg border border-gold/15 bg-gold-muted/15 hover:bg-gold-muted/25 transition-colors duration-300 card-press"
              >
                <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-foreground font-medium text-sm">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </RevealOnScroll>
  );
}

function JurisdictionCard({
  jurisdiction,
}: {
  jurisdiction: (typeof JURISDICTIONS)[number];
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const maxTilt = 4;
      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      setTilt({ rotateX, rotateY });
    },
    [],
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  return (
    <motion.div
      variants={fadeInUp}
      className="bg-card border border-border rounded-xl overflow-hidden card-luxury card-glass-hover group"
      style={{
        transform: isHovered
          ? `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(1.01)`
          : 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: isHovered
          ? 'transform 0.15s ease-out'
          : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top accent gradient — visible on hover */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="p-6 sm:p-8">
        {/* Flag + Name */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-4xl leading-none">{jurisdiction.flag}</span>
          <div>
            <h3 className="font-serif text-2xl sm:text-[28px] text-foreground leading-tight">
              {jurisdiction.name}
            </h3>
            <span className="inline-block mt-1 px-2.5 py-0.5 rounded text-[10px] uppercase tracking-widest font-semibold border border-gold/30 text-gold bg-gold-muted/20 badge-gold">
              {jurisdiction.region}
            </span>
          </div>
        </div>

        {/* Strategic use in gold-bordered callout */}
        <div className="border border-gold/25 rounded-lg p-4 mb-6 bg-gold-muted/15">
          <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
            Usage stratégique
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {jurisdiction.strategicUse}
          </p>
        </div>

        {/* Ideal profile */}
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
            Profil idéal
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {jurisdiction.idealProfile}
          </p>
        </div>

        {/* Advantages with gold checkmarks */}
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-3">
            Avantages
          </p>
          <ul className="space-y-2.5">
            {jurisdiction.advantages.map((adv, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-muted-foreground leading-relaxed">{adv}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* "En savoir plus" link — fades in on hover */}
        <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out mb-4">
          <button
            onClick={() => {}}
            className="inline-flex items-center gap-2 text-sm text-gold font-medium animated-underline group/link"
          >
            En savoir plus
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
          </button>
        </div>

        {/* Compliance reminder badge */}
        <div className="bg-gold-muted/20 border border-gold/15 rounded-lg p-4">
          <div className="flex items-start gap-2">
            <Shield className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">
                Conformité
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {jurisdiction.compliance}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function InternationalPage() {
  const { navigate } = useRouter();

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 text-center overflow-hidden bg-[#0F0F0F]">
        {/* Background image with dark overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/international-hero.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/60 via-[#0F0F0F]/40 to-[#0F0F0F]/80" />
        </div>
        <div className="pointer-events-none absolute inset-0 z-[1]" style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 60%, rgba(184,146,42,0.06) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <div className="mb-10 flex items-center justify-center gap-4">
              <div className="h-px w-10" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.5))' }} />
              <span className="text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] text-gold">Expansion internationale</span>
              <div className="h-px w-10" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.5))' }} />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-extralight tracking-tight leading-[1.06] text-[#EDE8DF]">
              Déploiement international
            </h1>
            <p className="mt-7 text-sm font-light leading-[1.9] text-[#6B6358] max-w-xl mx-auto">
              Des architectures cohérentes dans les juridictions stratégiques
            </p>
          </motion.div>
        </div>
      </section>
      {/* Important Disclaimer */}
      <section className="pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="border-2 border-gold/25 rounded-xl p-6 sm:p-8 bg-gold-muted/20 ml-[0px] mr-[0px] mt-[33px] mb-[33px]"
            >
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                    Principe fondamental
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    Nous recommandons une juridiction uniquement lorsqu&apos;elle
                    est cohérente avec votre activité, votre résidence, vos flux et
                    vos objectifs.
                  </p>
                </div>
              </div>
            </motion.div>
          </RevealOnScroll>
        </div>
      </section>
      {/* Statistics Banner */}
      <section className="py-8 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {STATS.map((stat, idx) => (
              <div key={stat.label} className="relative">
                <StatCard {...stat} />
                {/* Gold separator dots between cards (desktop only) */}
                {idx < STATS.length - 1 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </section>
      <LuxurySectionDivider />
      {/* Why International? */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <WhyInternationalCard />
        </div>
      </section>
      <LuxurySectionDivider />
      {/* Region Tabs */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="europe" className="w-full">
            <TabsList className="mb-10 sm:mb-14 flex flex-wrap gap-1 bg-transparent h-auto p-0 border-b border-border">
              {REGIONS.map((region) => (
                <TabsTrigger
                  key={region.id}
                  value={region.id}
                  className="data-[state=active]:text-gold data-[state=active]:border-gold data-[state=active]:bg-transparent border-b-2 border-transparent rounded-none px-5 py-3 text-sm font-medium text-muted-foreground transition-all duration-300 relative -mb-px hover:text-foreground"
                >
                  {region.label}
                </TabsTrigger>
              ))}
              <TabsTrigger
                value="sur-demande"
                className="data-[state=active]:text-gold data-[state=active]:border-gold data-[state=active]:bg-transparent border-b-2 border-transparent rounded-none px-5 py-3 text-sm font-medium text-muted-foreground transition-all duration-300 relative -mb-px hover:text-foreground"
              >
                Îles &amp; Sur demande
              </TabsTrigger>
            </TabsList>

            {REGIONS.map((region) => (
              <TabsContent key={region.id} value={region.id}>
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                >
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
                </motion.div>
              </TabsContent>
            ))}

            <TabsContent value="sur-demande">
              <div className="mb-8 rounded-xl border border-gold/15 bg-charcoal/60 p-6">
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <p className="text-sm font-light leading-relaxed text-white/55">
                    Ces destinations sont étudiées <strong className="text-white/70 font-medium">au cas par cas</strong> selon le profil du client, son activité, sa résidence fiscale et ses objectifs. Aucune de ces juridictions n'est proposée par défaut — chaque solution est construite sur mesure après audit stratégique.
                  </p>
                </div>
              </div>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {SUR_DEMANDE_TERRITORIES.map((t, i) => (
                  <motion.div
                    key={t.name}
                    variants={fadeInUp}
                    custom={i}
                    className="group relative rounded-xl border border-border bg-card overflow-hidden card-luxury card-glass-hover"
                  >
                    <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-4xl leading-none">{t.flag}</span>
                        <div>
                          <h3 className="font-serif text-lg text-foreground leading-tight">{t.name}</h3>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] uppercase tracking-widest font-semibold border border-gold/30 text-gold bg-gold-muted/20">
                            {t.region}
                          </span>
                        </div>
                      </div>
                      <div className="border border-gold/25 rounded-lg px-4 py-3 bg-gold-muted/15">
                        <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">Usage</p>
                        <p className="text-muted-foreground text-sm">{t.note}</p>
                      </div>
                      <p className="mt-4 text-xs text-muted-foreground/60 italic">
                        Étudié sur demande — conditions et profil analysés lors de l'audit.
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      <LuxurySectionDivider />
      {/* Compliance Disclaimer */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="bg-charcoal rounded-xl p-8 sm:p-10 relative noise-dark"
          >
            <div className="flex items-start gap-3 relative">
              <Shield className="w-6 h-6 text-gold mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-serif text-xl text-white mb-3">
                  Notre engagement conformité
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Chaque recommandation est formulée dans le strict respect des législations
                  locales et internationales. Nous coordonnons l&apos;ensemble des obligations
                  déclaratives (CRS, FATCA) et veillons à la substance réelle de chaque structure.
                  La conformité n&apos;est pas une contrainte — c&apos;est un avantage compétitif.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <LuxurySectionDivider />
      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="relative text-center glass-card rounded-xl p-10 sm:p-14 overflow-hidden bg-[#000000bf] border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a] border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px]"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
              Discutons de votre stratégie internationale
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Un déploiement international doit être cohérent et conforme.
              Contactez-nous pour une analyse de votre situation.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep btn-gold-glow btn-ripple"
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
