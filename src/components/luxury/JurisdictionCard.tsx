'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface JurisdictionCardProps {
  name: string;
  flag: string;
  region: string;
  strategicUse: string;
  advantages: string[];
  compliance: string;
  idealProfile: string;
}

export function JurisdictionCard({
  name,
  flag,
  region,
  strategicUse,
  advantages,
  compliance,
  idealProfile,
}: JurisdictionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className={cn(
        'bg-white border border-border rounded-sm overflow-hidden',
        'transition-all duration-500 hover:border-gold/30'
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header — always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-5 sm:p-6 flex items-center gap-4 text-left"
        aria-expanded={isExpanded}
      >
        <span className="text-3xl flex-shrink-0" role="img" aria-label={name}>
          {flag}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-lg sm:text-xl font-medium text-deep-black">
            {name}
          </h3>
          <span className="text-xs font-sans uppercase tracking-[0.15em] text-gold">
            {region}
          </span>
        </div>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300',
            isExpanded && 'rotate-180'
          )}
        />
      </button>

      {/* Expandable body */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="border-t border-border"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="p-5 sm:p-6 flex flex-col gap-5">
              <div>
                <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.15em] text-gold mb-2">
                  Usage stratégique
                </h4>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {strategicUse}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.15em] text-gold mb-2">
                  Avantages
                </h4>
                <ul className="flex flex-col gap-1.5">
                  {advantages.map((adv, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <span className="font-sans text-sm text-graphite">{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.15em] text-gold mb-2">
                  Conformité
                </h4>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {compliance}
                </p>
              </div>

              <div className="pt-3 border-t border-border">
                <p className="text-xs font-sans text-muted-foreground">
                  <span className="text-gold font-medium">Profil idéal :</span> {idealProfile}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
