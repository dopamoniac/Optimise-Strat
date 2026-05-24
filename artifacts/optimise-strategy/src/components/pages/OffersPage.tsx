'use client';

import { motion , type Variants} from 'framer-motion';
import {
  Check,
  ArrowRight,
  Star,
  CheckCircle2,
  X,
} from 'lucide-react';
import { OFFERS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { LuxurySectionDivider } from '@/components/ui/LuxurySectionDivider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const PRICING_FAQS = [
  {
    q: 'Comment sont déterminés les tarifs ?',
    a: 'Chaque tarif est établi après un audit approfondi de votre situation. La complexité de la structuration, le nombre de juridictions, les prestations incluses et la durée d\'accompagnement influencent le prix. Nous privilégions un devis transparent et détaillé.',
  },
  {
    q: 'Existe-t-il des facilités de paiement ?',
    a: 'Oui, nous proposons des échelonnements de paiement adaptés à la nature et à la durée de la mission. Les modalités sont discutées lors de l\'audit stratégique et intégrées à la proposition commerciale.',
  },
  {
    q: 'Que se passe-t-il après la prestation initiale ?',
    a: 'Selon la formule choisie, un suivi est inclus (de quelques mois à 24 mois pour le Pack Premium). Au-delà, nous proposons des contrats de suivi annuel pour maintenir l\'optimisation et assurer la conformité continue de votre structure.',
  },
];

const COMPARISON_FEATURES = [
  { label: 'Analyse & choix de la forme juridique', packs: [true, true, true, true] },
  { label: 'Rédaction des statuts', packs: [true, true, true, true] },
  { label: 'Formalités & immatriculation', packs: [true, true, true, true] },
  { label: 'Coordination partenaires', packs: [true, true, true, true] },
  { label: 'Audit fiscal personnalisé', packs: [false, true, true, true] },
  { label: 'Architecture de holding / groupe', packs: [false, true, true, true] },
  { label: 'Stratégie de rémunération', packs: [false, true, true, true] },
  { label: 'TUP & restructuration sociétaire', packs: [false, true, true, true] },
  { label: 'Accompagnement stratégique 24 mois', packs: [false, false, true, true] },
  { label: 'Coordination comptable', packs: [false, false, true, true] },
  { label: 'Accompagnement bancaire', packs: [false, false, true, true] },
  { label: 'Revue fiscale annuelle', packs: [false, false, true, true] },
  { label: 'Applications & logiciels de gestion', packs: [false, false, true, true] },
  { label: 'Développement business & scaling', packs: [false, false, false, true] },
  { label: 'Stratégie de marque & marketing', packs: [false, false, false, true] },
  { label: 'Structuration internationale avancée', packs: [false, false, false, true] },
  { label: 'Reporting & pilotage stratégique', packs: [false, false, false, true] },
];

interface OfferCardProps {
  offer: (typeof OFFERS)[number];
  index: number;
}

function OfferCard({ offer, index }: OfferCardProps) {
  const { navigate } = useRouter();

  return (
    <motion.div
      variants={fadeInUp}
      className={`relative bg-card rounded-xl overflow-hidden card-hover-lift ${
        offer.featured
          ? 'border-2 border-gold shadow-lg shadow-gold/10 sm:scale-[1.02] z-10'
          : 'border border-border card-luxury'
      }`}
    >
      {/* Gold top gradient */}
      <div className={`h-1 ${
        offer.featured
          ? 'bg-gradient-to-r from-gold via-gold-light to-gold'
          : 'bg-gradient-to-r from-gold/30 via-gold/50 to-transparent'
      }`} />

      {/* Featured badge */}
      {offer.featured && (
        <div className="bg-gold text-white text-center py-2 px-4">
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5" />
            Recommandé
          </div>
        </div>
      )}

      <div className="p-6 sm:p-8">
        {/* Title area */}
        <div className="mb-6">
          <h3 className="font-serif text-2xl sm:text-3xl text-foreground">
            {offer.title}
          </h3>
          <p className="text-gold font-medium text-sm mt-1">{offer.subtitle}</p>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-sm sm:text-[15px] leading-relaxed mb-6">
          {offer.description}
        </p>

        {/* Includes list */}
        <ul className="space-y-3 mb-6">
          {offer.includes.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <div
                className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                  offer.featured
                    ? 'bg-gold/15'
                    : 'bg-gold-muted/60'
                }`}
              >
                <Check
                  className={`w-3 h-3 ${
                    offer.featured ? 'text-gold' : 'text-gold/70'
                  }`}
                />
              </div>
              <span className="text-sm text-muted-foreground leading-relaxed">
                {item}
              </span>
            </li>
          ))}
        </ul>

        {/* Ideal for */}
        <div className="mb-6 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Idéal pour : </span>
          {offer.idealFor}
        </div>

        {/* Price */}
        <div className="mb-6 py-4 border-t border-b border-border text-center">
          <p className="font-serif text-lg text-foreground">Sur devis après audit</p>
          <p className="text-xs text-muted-foreground mt-1">
            Tarif adapté à votre situation
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate('contact')}
          className={`w-full py-3 rounded-lg font-medium text-sm transition-all duration-300 btn-sweep btn-gold-glow ${
            offer.featured
              ? 'bg-gold text-white hover:bg-gold/90'
              : 'bg-secondary text-foreground hover:bg-gold-muted/60 border border-border'
          }`}
        >
          Demander une analyse
          <ArrowRight className="w-4 h-4 ml-2 inline-block" />
        </button>
      </div>
    </motion.div>
  );
}

export default function OffersPage() {
  const { navigate } = useRouter();

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-[#0F0F0F]"
        style={{ minHeight: 'clamp(300px, 40vw, 540px)' }}
      >
        {/* Hero image — full bleed, focal point on logo/desk area */}
        <picture>
          <source srcSet="/images/offres-hero.webp" type="image/webp" />
          <img
            src="/images/offres-hero.png"
            alt=""
            aria-hidden="true"
            width={1920}
            height={640}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center 30%', display: 'block' }}
            draggable={false}
          />
        </picture>

        {/* Dark overlay for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(15,15,15,0.60) 0%, rgba(15,15,15,0.35) 42%, rgba(15,15,15,0.60) 78%, rgba(15,15,15,0.90) 100%)',
          }}
        />
        {/* Gold radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 55%, rgba(184,146,42,0.05) 0%, transparent 70%)' }}
        />

        {/* Text */}
        <div
          className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-14 sm:py-24"
          style={{ minHeight: 'inherit' }}
        >
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <div className="mb-8 sm:mb-10 flex items-center justify-center gap-4">
              <div className="h-px w-10" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.55))' }} />
              <span className="text-[10px] sm:text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] text-gold">Nos offres</span>
              <div className="h-px w-10" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.55))' }} />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-extralight tracking-tight leading-[1.06] text-[#EDE8DF]">
              Nos offres
            </h1>
            <div className="mx-auto mt-6" style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, rgba(184,146,42,0.7), transparent)' }} />
            <p className="mt-5 text-sm font-light leading-[1.9] max-w-xl mx-auto" style={{ color: 'rgba(237,232,223,0.55)' }}>
              Des formules adaptées à chaque étape de votre parcours
            </p>
          </motion.div>
        </div>
      </section>
      {/* Offer Cards */}
      <section className="py-16 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-5 items-start"
          >
            {OFFERS.map((offer, index) => (
              <OfferCard key={offer.slug} offer={offer} index={index} />
            ))}
          </motion.div>
          </RevealOnScroll>
          {/* pattern-dots background */}
          <div className="pattern-dots absolute inset-0 pointer-events-none" aria-hidden="true" />
        </div>
      </section>
      <LuxurySectionDivider />
      {/* Comparison Table */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll delay={0.1}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-3">
                Comparatif des formules
              </h2>
              <p className="text-muted-foreground text-sm">
                Trouvez la formule qui correspond le mieux à vos besoins
              </p>
            </div>

            <div className="glass-card rounded-xl overflow-hidden">
              {/* Table Header - scrollable on mobile */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px]">
                  <thead>
                    <tr className="border-b border-border table-header-gold">
                      <th className="text-left text-xs uppercase tracking-wider text-gold font-semibold px-6 py-4 w-[40%] border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a] border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] bg-[#f2f2f2]">
                        Prestation
                      </th>
                      {OFFERS.map((offer) => (
                        <th
                          key={offer.slug}
                          className="text-center px-4 py-4 text-sm font-serif border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a] border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] text-foreground bg-[#f2f2f2]"
                        >
                          <span className="text-xs block mb-0.5 text-muted-foreground font-sans font-normal">
                            {offer.subtitle}
                          </span>
                          {offer.title.replace('Pack ', '')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_FEATURES.map((feature, idx) => (
                      <tr
                        key={idx}
                        className="border-b border-border/50 last:border-0"
                      >
                        <td className="px-6 py-3.5 text-sm text-muted-foreground border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a] bg-[#f2f2f2]">
                          {feature.label}
                        </td>
                        {feature.packs.map((included, pIdx) => (
                          <td
                            key={pIdx}
                            className="text-center px-4 py-3.5 border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a] border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] bg-[#f2f2f2]"
                          >
                            {included ? (
                              <CheckCircle2 className="w-5 h-5 text-gold mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
          </RevealOnScroll>
        </div>
      </section>
      <LuxurySectionDivider />
      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-8 text-center">
              Questions fréquentes
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {PRICING_FAQS.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`faq-${idx}`}
                  className="border-border/50"
                >
                  <AccordionTrigger className="text-left text-[15px] text-foreground hover:text-gold transition-colors duration-200 py-4">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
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
            className="relative text-center glass-card rounded-xl p-6 sm:p-10 md:p-14 overflow-hidden card-hover-lift border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a] border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] bg-[#100f0d]"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
              Vous ne savez pas quelle formule choisir ?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Un premier audit stratégique permet de déterminer la formule la
              plus adaptée à votre situation et vos objectifs.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep btn-ripple btn-gold-glow"
            >
              Réserver un audit stratégique
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
