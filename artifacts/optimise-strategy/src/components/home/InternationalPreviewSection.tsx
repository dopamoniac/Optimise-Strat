'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Globe } from 'lucide-react';
import { JURISDICTIONS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { staggerContainer, fadeUp, AnimatedSection } from './sections';

const FEATURED_SLUGS = [
  'france',
  'luxembourg',
  'dubai',
  'royaume-uni',
  'etats-unis',
  'hong-kong',
  'singapour',
  'estonie',
  'chypre',
  'andorre',
  'portugal',
  'espagne',
];

export default function InternationalPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useRouter();

  const featured = FEATURED_SLUGS
    .map((slug) => JURISDICTIONS.find((j) => j.slug === slug))
    .filter(Boolean) as typeof JURISDICTIONS;

  return (
    <section
      id="international"
      className="relative overflow-hidden bg-charcoal py-24 md:py-32"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(181,137,46,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(181,137,46,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute left-[15%] top-[20%] h-32 w-32 rounded-full border border-gold/5" />
        <div className="absolute left-[55%] top-[30%] h-48 w-48 rounded-full border border-gold/5" />
        <div className="absolute left-[35%] top-[60%] h-24 w-24 rounded-full border border-gold/5" />
        <div className="absolute left-[75%] top-[50%] h-36 w-36 rounded-full border border-gold/5" />
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="20%" y1="25%" x2="55%" y2="35%" stroke="#B5892E" strokeWidth="0.5" opacity="0.08" />
          <line x1="55%" y1="35%" x2="80%" y2="55%" stroke="#B5892E" strokeWidth="0.5" opacity="0.08" />
          <line x1="40%" y1="65%" x2="20%" y2="25%" stroke="#B5892E" strokeWidth="0.5" opacity="0.08" />
        </svg>
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-8 flex items-center justify-center gap-4">
            <div className="h-px w-10" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.5))' }} />
            <span className="text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] text-gold">International</span>
            <div className="h-px w-10" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.5))' }} />
          </div>
          <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl lg:text-5xl font-extrabold text-center text-[#b8922a] mb-6">
            Déploiement international stratégique
          </h2>
          <p className="mx-auto max-w-2xl text-sm font-light leading-[1.9] text-white/50">
            Nous accompagnons les entrepreneurs dans la structuration de leur activité en France, en Europe et à l'international, uniquement lorsque la juridiction choisie est cohérente avec leur profil, leur résidence fiscale, leur activité et leurs objectifs.
          </p>
        </motion.div>

        {/* Jurisdiction cards */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {featured.map((jurisdiction, i) => (
            <motion.div
              key={jurisdiction.slug}
              variants={fadeUp}
              custom={i}
              className="group relative rounded-xl border border-gold/15 bg-graphite/50 p-5 hover:border-gold/30 hover:bg-graphite/80 transition-all duration-300"
            >
              <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: 'inset 0 0 40px rgba(181, 137, 46, 0.05)' }} />
              <div className="relative flex items-center gap-3">
                <span className="text-3xl leading-none text-[#b8922a]">{jurisdiction.flag}</span>
                <div>
                  <p className="font-serif text-sm font-medium text-white">{jurisdiction.name}</p>
                  <p className="text-[10px] text-gold/50 mt-0.5">{jurisdiction.region}</p>
                </div>
              </div>
            </motion.div>
          ))}

        </motion.div>

        {/* Sur demande — îles & territoires */}
        <AnimatedSection delay={0.4} className="mt-8">
          <div className="rounded-2xl border border-gold/20 bg-graphite/40 p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-gold/10">
                <Globe className="h-4 w-4 text-gold" />
              </div>
              <div>
                <p className="font-serif text-sm font-semibold text-white">Îles &amp; territoires — sur demande</p>
                <p className="text-[10px] text-gold/50 mt-0.5">Étudiés au cas par cas selon profil, activité &amp; objectifs</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { flag: '🇲🇺', name: 'Île Maurice' },
                { flag: '🇸🇨', name: 'Seychelles' },
                { flag: '🇧🇸', name: 'Bahamas' },
                { flag: '🇰🇾', name: 'Îles Caïmans' },
                { flag: '🇻🇬', name: 'Îles Vierges Brit.' },
                { flag: '🇲🇹', name: 'Malte' },
                { flag: '🇲🇨', name: 'Monaco' },
                { flag: '🇬🇬', name: 'Guernesey' },
                { flag: '🇯🇪', name: 'Jersey' },
                { flag: '🇮🇲', name: 'Île de Man' },
                { flag: '🇧🇿', name: 'Belize' },
                { flag: '🇵🇦', name: 'Panama' },
                { flag: '🇲🇻', name: 'Maldives' },
                { flag: '🇸🇲', name: 'Saint-Marin' },
                { flag: '🇧🇭', name: 'Bahreïn' },
                { flag: '🇶🇦', name: 'Qatar' },
                { flag: '🇴🇲', name: 'Oman' },
                { flag: '🌐', name: 'Autres destinations…' },
              ].map(({ flag, name }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/15 bg-white/5 px-3 py-1 text-xs text-white/60 hover:border-gold/30 hover:text-white/80 transition-colors"
                >
                  <span>{flag}</span>
                  <span>{name}</span>
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Explanatory paragraph */}
        <AnimatedSection delay={0.6} className="mt-14 mx-auto max-w-3xl rounded-xl border border-gold/10 bg-graphite/30 p-8">
          <p className="text-sm font-light leading-[1.9] text-white/55 text-center">
            Chaque implantation est analysée selon l'activité, le chiffre d'affaires, la résidence fiscale, les obligations légales, les flux financiers et les objectifs de développement. Notre approche privilégie la cohérence, la conformité et l'efficacité long terme.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.25))' }} />
            <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold/60 text-center">
              Aucune juridiction n'est proposée automatiquement —&nbsp;chaque solution est construite sur mesure après audit stratégique
            </p>
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.25))' }} />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.8} className="mt-10 text-center">
          <button
            onClick={() => navigate('international')}
            className="btn-sweep inline-flex items-center gap-2 rounded-lg border border-gold/30 px-8 py-4 text-sm font-semibold text-gold transition-all hover:border-gold hover:bg-gold/10"
          >
            Voir toutes les juridictions
            <ArrowRight className="h-4 w-4" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
