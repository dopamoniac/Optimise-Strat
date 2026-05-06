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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <main className="min-h-screen">
      <PageHero
        title="Nos expertises"
        subtitle="Des solutions stratégiques complètes pour entrepreneurs ambitieux"
      />

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {SERVICES.map((service) => {
              const IconComponent = ICON_MAP[service.icon] || Building2;
              return (
                <motion.div
                  key={service.slug}
                  variants={itemVariants}
                  onClick={() => navigate(`services/${service.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`services/${service.slug}`);
                    }
                  }}
                  className="group relative bg-card border border-border rounded-xl p-8 cursor-pointer card-gold-glow transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Icon */}
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-gold-muted/60 flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-gold" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-foreground group-hover:text-gold transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-sm text-gold font-medium mt-0.5">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {service.shortDescription}
                  </p>

                  {/* CTA link */}
                  <div className="mt-6 flex items-center gap-2 text-gold text-sm font-medium group-hover:gap-3 transition-all duration-300">
                    <span>En savoir plus</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
