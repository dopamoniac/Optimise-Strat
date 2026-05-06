'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { GoldDivider } from './GoldDivider';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  label?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  title,
  subtitle,
  label,
  className,
  align = 'center',
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && (
        <span className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-gold">
          {label}
        </span>
      )}

      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-deep-black leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="font-sans text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}

      <GoldDivider variant="short" />
    </motion.div>
  );
}
