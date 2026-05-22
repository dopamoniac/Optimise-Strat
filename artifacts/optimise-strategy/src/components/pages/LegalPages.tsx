'use client';

import { useMemo, useState, useEffect } from 'react';
import { motion , type Variants} from 'framer-motion';
import { ChevronRight, Calendar, FileText, ShieldCheck } from 'lucide-react';
import { LEGAL_CONTENT } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { LuxurySectionDivider } from '@/components/ui/LuxurySectionDivider';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const LEGAL_SLUG_MAP: Record<string, keyof typeof LEGAL_CONTENT> = {
  'mentions-legales': 'mentionsLegales',
  'politique-confidentialite': 'politiqueConfidentialite',
  'conditions-utilisation': 'conditionsUtilisation',
  'politique-cookies': 'politiqueCookies',
};

const LEGAL_LABELS: Record<string, string> = {
  'mentions-legales': 'Mentions légales',
  'politique-confidentialite': 'Politique de confidentialité',
  'conditions-utilisation': "Conditions d'utilisation",
  'politique-cookies': 'Politique de cookies',
};

const LAST_UPDATED = '22 mai 2025';

interface LegalPagesProps {
  slug: string;
}

interface SectionHeading {
  id: string;
  text: string;
}

function extractHeadings(content: string): SectionHeading[] {
  const headings: SectionHeading[] = [];
  const paragraphs = content.split('\n\n');

  for (const block of paragraphs) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    const lines = trimmed.split('\n');
    const firstLine = lines[0];
    const restLines = lines.slice(1);

    const isHeading =
      firstLine.length < 80 &&
      !firstLine.startsWith('-') &&
      !firstLine.startsWith('*') &&
      restLines.length > 0;

    if (isHeading) {
      const id = firstLine
        .toLowerCase()
        .replace(/[^a-z0-9àâäéèêëïîôùûüÿçœæ\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      headings.push({ id, text: firstLine });
    }
  }

  return headings;
}

function renderLegalContent(content: string) {
  const paragraphs = content.split('\n\n');

  return paragraphs.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    const lines = trimmed.split('\n');
    const firstLine = lines[0];
    const restLines = lines.slice(1);

    const isHeading =
      firstLine.length < 80 &&
      !firstLine.startsWith('-') &&
      !firstLine.startsWith('*') &&
      restLines.length > 0;

    // Generate an id for jump links
    const headingId = isHeading
      ? firstLine
          .toLowerCase()
          .replace(/[^a-z0-9àâäéèêëïîôùûüÿçœæ\s-]/g, '')
          .trim()
          .replace(/\s+/g, '-')
      : undefined;

    if (isHeading) {
      return (
        <div key={idx} className="mt-10 mb-5 scroll-mt-28" id={headingId}>
          <h2 className="font-serif text-xl sm:text-[22px] text-foreground dark:text-foreground mb-4 tracking-wide flex items-center gap-3">
            <span className="w-5 h-px bg-gold flex-shrink-0" />
            {firstLine}
          </h2>
          {restLines.length > 0 && (
            <div>
              {restLines.map((line, liIdx) => {
                const lineTrimmed = line.trim();
                if (!lineTrimmed) return null;

                // List items
                if (lineTrimmed.startsWith('- ')) {
                  return (
                    <li key={liIdx} className="flex items-start gap-2.5 ml-3 text-muted-foreground font-light leading-[1.8] text-sm mb-1">
                      <span className="text-gold mt-[7px] text-[6px] flex-shrink-0">◆</span>
                      <span dangerouslySetInnerHTML={{ __html: formatInline(lineTrimmed.slice(2)) }} />
                    </li>
                  );
                }

                // Numbered items
                if (/^\d+\.\s/.test(lineTrimmed)) {
                  const num = lineTrimmed.match(/^(\d+)\./)?.[1] || '';
                  const text = lineTrimmed.replace(/^\d+\.\s/, '');
                  return (
                    <li key={liIdx} className="flex items-start gap-2.5 ml-3 text-muted-foreground font-light leading-[1.8] text-sm mb-1">
                      <span className="text-gold font-serif font-semibold text-xs mt-[3px] flex-shrink-0 min-w-[1.25rem]">
                        {num}.
                      </span>
                      <span dangerouslySetInnerHTML={{ __html: formatInline(text) }} />
                    </li>
                  );
                }

                return (
                  <p
                    key={liIdx}
                    className="text-muted-foreground font-light leading-[1.8] text-sm my-2.5"
                    dangerouslySetInnerHTML={{ __html: formatInline(lineTrimmed) }}
                  />
                );
              })}
            </div>
          )}
        </div>
      );
    }

    // Pure list block
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return (
        <ul key={idx} className="space-y-2 my-5 ml-3">
          {lines.map((line, liIdx) => (
            <li key={liIdx} className="flex items-start gap-2.5 text-muted-foreground font-light leading-[1.8] text-sm">
              <span className="text-gold mt-[7px] text-[6px] flex-shrink-0">◆</span>
              <span dangerouslySetInnerHTML={{ __html: formatInline(line.trim().slice(2)) }} />
            </li>
          ))}
        </ul>
      );
    }

    // Regular paragraph with possible inline formatting
    return (
      <p
        key={idx}
        className="text-muted-foreground font-light leading-[1.8] text-sm my-3"
        dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
      />
    );
  });
}

function formatInline(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground font-medium">$1</strong>');
}

function Breadcrumb({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  return (
    <motion.nav
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      aria-label="Fil d'Ariane"
      className="flex items-center gap-1.5 text-sm font-sans"
    >
      <button
        onClick={() => navigate('')}
        className="text-ivory/40 hover:text-ivory/70 transition-all duration-300"
      >
        Accueil
      </button>
      <ChevronRight className="w-3 h-3 text-ivory/20" strokeWidth={1.5} />
      <span className="text-ivory/40 hover:text-ivory/70 transition-all duration-300 cursor-pointer" onClick={() => navigate('mentions-legales')}>
        Légal
      </span>
      <ChevronRight className="w-3 h-3 text-ivory/20" strokeWidth={1.5} />
      <span className="text-ivory/80 font-light">{LEGAL_LABELS[slug] || slug}</span>
    </motion.nav>
  );
}

function PageHero({ title, slug }: { title: string; slug: string }) {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-background" />
      {/* Decorative dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Gold decorative circles */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[300px] h-[300px] rounded-full border border-gold/[0.06] -translate-x-1/4" />
        <div className="absolute inset-10 rounded-full border border-gold/[0.08]" />
        <div className="absolute inset-20 rounded-full border border-gold/[0.05]" />
      </div>

      {/* Bottom gold divider */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Breadcrumb slug={slug} />
        </motion.div>

        <motion.div className="flex items-center gap-3 mt-6 mb-3" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-4 h-4 text-gold" strokeWidth={1.5} />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] text-white tracking-tight leading-tight"
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-2 mt-4 text-ivory/30 text-xs font-sans"
        >
          <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Dernière mise à jour : {LAST_UPDATED}</span>
        </motion.div>
      </div>
    </section>
  );
}

function TableOfContents({ headings }: { headings: SectionHeading[] }) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -60% 0px' }
    );

    // Small delay to let DOM render
    const timer = setTimeout(() => {
      headings.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8 p-5 sm:p-6 bg-ivory/60 border border-gold/[0.08] rounded-sm"
    >
      <p className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-gold mb-4 heading-glow">
        Sommaire
      </p>
      <ol className="flex flex-col gap-1.5">
        {headings.map(({ id, text }, idx) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`flex items-center gap-2.5 text-sm font-sans transition-all duration-200 py-1 group ${
                activeId === id
                  ? 'text-gold dark:text-gold font-medium'
                  : 'text-muted-foreground dark:text-muted-foreground hover:text-gold dark:hover:text-gold'
              }`}
            >
              <span className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 text-[10px] transition-all duration-200 ${
                activeId === id
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-border text-muted-foreground/50 group-hover:border-gold/50 group-hover:text-gold'
              }`}>
                {idx + 1}
              </span>
              <span className="line-clamp-1">{text}</span>
            </a>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}

export default function LegalPages({ slug }: LegalPagesProps) {
  const { navigate } = useRouter();

  const contentKey = LEGAL_SLUG_MAP[slug];
  const legalData = useMemo(
    () => (contentKey ? LEGAL_CONTENT[contentKey] : null),
    [contentKey]
  );

  const headings = useMemo(() => {
    if (!legalData) return [];
    return extractHeadings(legalData.content);
  }, [legalData]);

  if (!legalData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-serif text-3xl text-foreground mb-4">Page non trouvée</h1>
          <p className="text-muted-foreground mb-8 font-light">
            La page que vous recherchez n&apos;existe pas.
          </p>
          <button
            onClick={() => navigate('')}
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
          >
            Retour à l&apos;accueil
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <PageHero title={legalData.title} slug={slug} />

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            {/* Table of Contents */}
            <TableOfContents headings={headings} />

            {/* Content */}
            <RevealOnScroll>
            <div className="glass-card rounded-lg p-6 sm:p-8 lg:p-10">
              {renderLegalContent(legalData.content)}

              {/* Compliance Disclaimer */}
              <div className="mt-12 pt-6 border-t border-gold/10">
                <div className="glass-card rounded-lg p-5 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs font-sans font-semibold uppercase tracking-[0.15em] text-gold mb-1.5">
                      Avertissement
                    </p>
                    <p className="text-xs text-muted-foreground/60 leading-relaxed font-light">
                      Les informations contenues dans ce document sont fournies à titre indicatif
                      et ne constituent en aucun cas un conseil juridique. OPTIMISE Strategy
                      décline toute responsabilité quant à l&apos;utilisation de ces informations.
                      Pour toute question, veuillez consulter notre{' '}
                      <button
                        onClick={() => navigate('contact')}
                        className="text-gold/70 hover:text-gold underline underline-offset-2 transition-colors"
                      >
                        équipe
                      </button>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
            </RevealOnScroll>

            <LuxurySectionDivider />

            {/* Footer links */}
            <div className="mt-10 p-5 glass-card rounded-lg">
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-gold mb-4">
                Pages légales
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(LEGAL_SLUG_MAP).map(([s, key]) => {
                  const data = LEGAL_CONTENT[key];
                  const isActive = s === slug;
                  return (
                    <button
                      key={s}
                      onClick={() => navigate(s)}
                      className={`flex items-center gap-2.5 text-sm font-sans p-2 rounded-sm transition-all duration-200 ${
                        isActive
                          ? 'text-gold font-medium bg-gold/5 border border-gold/10'
                          : 'text-muted-foreground hover:text-gold hover:bg-gold/5'
                      }`}
                    >
                      <span className={`w-1 h-1 rounded-full flex-shrink-0 ${isActive ? 'bg-gold' : 'bg-border'}`} />
                      {data.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
