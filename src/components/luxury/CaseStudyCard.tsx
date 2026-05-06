'use client';

import { motion } from 'framer-motion';
import { useRouter } from '@/lib/router';
import { cn } from '@/lib/utils';

interface CaseStudyCardProps {
  title: string;
  summary: string;
  category: string;
  slug: string;
}

export function CaseStudyCard({ title, summary, category, slug }: CaseStudyCardProps) {
  const { navigate } = useRouter();

  return (
    <motion.article
      className={cn(
        'group relative bg-white border border-border rounded-sm p-6 sm:p-8',
        'cursor-pointer transition-all duration-500 hover:border-gold/30',
        'hover:shadow-[0_4px_24px_rgba(181,137,46,0.08)]'
      )}
      onClick={() => navigate(`etudes-de-cas/${slug}`)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') navigate(`etudes-de-cas/${slug}`);
      }}
    >
      <div className="flex flex-col gap-4">
        <span className="inline-block self-start text-xs font-sans font-semibold uppercase tracking-[0.15em] text-gold bg-gold/10 px-3 py-1 rounded-sm">
          {category}
        </span>

        <h3 className="font-serif text-xl font-medium text-deep-black leading-snug group-hover:text-gold transition-colors duration-300">
          {title}
        </h3>

        <p className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {summary}
        </p>

        <div className="flex items-center gap-2 text-gold mt-2">
          <span className="text-xs font-sans font-medium uppercase tracking-wider">
            Découvrir
          </span>
          <svg
            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
          </svg>
        </div>
      </div>
    </motion.article>
  );
}
