'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Globe,
  UserCheck,
  Clock,
  Award,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Globe,
  UserCheck,
  Clock,
  Award,
};

interface TrustBadgeProps {
  label: string;
  icon: string;
}

export function TrustBadge({ label, icon }: TrustBadgeProps) {
  const IconComponent = iconMap[icon] || ShieldCheck;

  return (
    <motion.div
      className="flex flex-col items-center gap-3 py-4"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
        <IconComponent className="w-5 h-5 text-gold" strokeWidth={1.5} />
      </div>
      <span className="font-sans text-xs sm:text-sm text-muted-foreground text-center">
        {label}
      </span>
    </motion.div>
  );
}
