'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { cn } from '@/lib/utils';

interface OfferCardProps {
  title: string;
  subtitle: string;
  description: string;
  includes: string[];
  idealFor: string;
  featured?: boolean;
}

export function OfferCard({
  title,
  subtitle,
  description,
  includes,
  idealFor,
  featured = false,
}: OfferCardProps) {
  const { navigate } = useRouter();

  return (
    <motion.div
      className={cn(
        'relative bg-white rounded-sm p-6 sm:p-8 flex flex-col',
        featured
          ? 'border-2 border-gold shadow-[0_4px_30px_rgba(181,137,46,0.1)]'
          : 'border border-border'
      )}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-gold text-white text-xs font-sans font-semibold uppercase tracking-[0.15em] px-4 py-1 rounded-sm">
            Recommandé
          </span>
        </div>
      )}

      <div className="flex flex-col gap-5 flex-1">
        <div>
          <h3 className="font-serif text-2xl font-medium text-deep-black">
            {title}
          </h3>
          <p className="text-xs font-sans uppercase tracking-[0.15em] text-gold mt-1">
            {subtitle}
          </p>
        </div>

        <p className="font-sans text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        <ul className="flex flex-col gap-2.5 flex-1">
          {includes.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <div className="w-4 h-4 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-2.5 h-2.5 text-gold" strokeWidth={3} />
              </div>
              <span className="font-sans text-sm text-graphite">{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-border">
          <p className="text-xs font-sans text-muted-foreground mb-4">
            <span className="text-gold font-medium">Idéal pour :</span> {idealFor}
          </p>
          <button
            onClick={() => navigate('contact')}
            className={cn(
              'w-full py-3 px-6 rounded-sm font-sans text-sm font-medium',
              'transition-all duration-300',
              featured
                ? 'bg-gold text-white hover:bg-gold-light btn-sweep btn-ripple'
                : 'bg-deep-black text-ivory hover:bg-graphite btn-sweep'
            )}
          >
            Demander une analyse
          </button>
        </div>
      </div>
    </motion.div>
  );
}
