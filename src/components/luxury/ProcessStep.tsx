'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  details?: string[];
  isLast?: boolean;
}

export function ProcessStep({ number, title, description, details, isLast = false }: ProcessStepProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="relative pl-10 sm:pl-16"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Vertical connecting line */}
      {!isLast && (
        <div className="absolute left-[23px] sm:left-[31px] top-10 bottom-0 w-px bg-gradient-to-b from-gold/40 to-transparent" />
      )}

      {/* Step number circle */}
      <div className="absolute left-0 top-0 w-[48px] sm:w-[64px] h-[48px] sm:h-[64px] flex items-center justify-center">
        <span className="font-serif text-2xl sm:text-3xl font-light text-gold">
          {number}
        </span>
      </div>

      {/* Content */}
      <div className="pb-10 sm:pb-14">
        <h3 className="font-serif text-xl sm:text-2xl font-medium text-deep-black mb-2">
          {title}
        </h3>
        <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
          {description}
        </p>

        {details && details.length > 0 && (
          <div className="mt-4">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1.5 text-gold hover:text-gold-light transition-colors duration-300"
              aria-expanded={isExpanded}
            >
              <span className="text-xs font-sans font-medium uppercase tracking-wider">
                {isExpanded ? 'Réduire' : 'En savoir plus'}
              </span>
              <ChevronDown
                className={cn(
                  'w-3.5 h-3.5 transition-transform duration-300',
                  isExpanded && 'rotate-180'
                )}
              />
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.ul
                  className="mt-3 flex flex-col gap-2"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <span className="font-sans text-sm text-graphite">{detail}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
}
