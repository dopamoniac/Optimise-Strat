'use client';

import { motion } from 'framer-motion';
import { useRouter } from '@/lib/router';
import { cn } from '@/lib/utils';

interface CTASectionProps {
  title: string;
  description: string;
  buttonText?: string;
  className?: string;
}

export function CTASection({
  title,
  description,
  buttonText = 'Réserver un audit stratégique',
  className,
}: CTASectionProps) {
  const { navigate } = useRouter();

  return (
    <section className={cn('bg-gold-muted py-20 sm:py-24', className)}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          className="flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-deep-black leading-tight max-w-3xl">
            {title}
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {description}
          </p>
          <motion.button
            onClick={() => navigate('contact')}
            className={cn(
              'mt-2 py-3.5 px-8 rounded-sm',
              'bg-gold text-white font-sans text-sm font-semibold',
              'uppercase tracking-wider',
              'btn-sweep',
              'hover:bg-gold-light transition-colors duration-300'
            )}
            whileHover={{ y: -1 }}
            transition={{ duration: 0.2 }}
          >
            {buttonText}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
