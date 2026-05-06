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
  type LucideIcon,
} from 'lucide-react';
import { useRouter } from '@/lib/router';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
};

interface ServiceCardProps {
  title: string;
  subtitle?: string;
  description: string;
  icon: string;
  slug: string;
}

export function ServiceCard({ title, subtitle, description, icon, slug }: ServiceCardProps) {
  const { navigate } = useRouter();
  const IconComponent = iconMap[icon] || Building2;

  const handleClick = () => {
    navigate(`services/${slug}`);
  };

  return (
    <motion.div
      className={cn(
        'group relative bg-white border border-border rounded-sm p-6 sm:p-8',
        'cursor-pointer card-gold-glow',
        'transition-all duration-500'
      )}
      onClick={handleClick}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleClick();
      }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
            <IconComponent className="w-5 h-5 text-gold" strokeWidth={1.5} />
          </div>
          <svg
            className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-x-0 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
          </svg>
        </div>

        <div>
          <h3 className="font-serif text-xl font-medium text-deep-black mb-1">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs font-sans uppercase tracking-[0.15em] text-gold mb-3">
              {subtitle}
            </p>
          )}
        </div>

        <p className="font-sans text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
