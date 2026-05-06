'use client';

import { motion } from 'framer-motion';
import { useRouter } from '@/lib/router';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  hash: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: BreadcrumbItem[];
}

export function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  const { navigate } = useRouter();

  return (
    <section className="bg-white pt-28 sm:pt-32 pb-16 sm:pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Breadcrumbs */}
          {breadcrumb && breadcrumb.length > 0 && (
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs font-sans">
              {breadcrumb.map((item, i) => (
                <span key={item.hash + item.label} className="flex items-center gap-2">
                  {i > 0 && (
                    <span className="text-gold">/</span>
                  )}
                  <button
                    onClick={() => navigate(item.hash)}
                    className={cn(
                      'transition-colors duration-200',
                      i === breadcrumb.length - 1
                        ? 'text-gold font-medium'
                        : 'text-muted-foreground hover:text-gold'
                    )}
                  >
                    {item.label}
                  </button>
                </span>
              ))}
            </nav>
          )}

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-deep-black leading-tight">
            {title}
          </h1>

          {/* Gold divider */}
          <div className="h-px w-16 bg-gradient-to-r from-gold to-transparent" />

          {/* Subtitle */}
          {subtitle && (
            <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
