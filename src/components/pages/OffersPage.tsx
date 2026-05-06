'use client';

import { motion } from 'framer-motion';
import { Check, ArrowRight, Star } from 'lucide-react';
import { OFFERS } from '@/lib/constants';
import { useRouter } from '@/lib/router';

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

interface OfferCardProps {
  offer: (typeof OFFERS)[number];
  index: number;
}

function OfferCard({ offer, index }: OfferCardProps) {
  const { navigate } = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative bg-card rounded-xl overflow-hidden ${
        offer.featured
          ? 'border-2 border-gold shadow-lg shadow-gold/10 sm:scale-[1.02] z-10'
          : 'border border-border card-gold-glow'
      }`}
    >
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
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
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
          className={`w-full py-3 rounded-lg font-medium text-sm transition-all duration-300 btn-sweep ${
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
      <PageHero
        title="Nos offres"
        subtitle="Des formules adaptées à chaque étape de votre parcours"
      />

      {/* Offer Cards */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-5 items-start">
            {OFFERS.map((offer, index) => (
              <OfferCard key={offer.slug} offer={offer} index={index} />
            ))}
          </div>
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
              Vous ne savez pas quelle formule choisir ?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Un premier audit stratégique permet de déterminer la formule la
              plus adaptée à votre situation et vos objectifs.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep"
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
