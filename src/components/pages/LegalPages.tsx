'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { LEGAL_CONTENT } from '@/lib/constants';
import { useRouter } from '@/lib/router';

const fadeUp = {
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

interface LegalPagesProps {
  slug: string;
}

function renderLegalContent(content: string) {
  const paragraphs = content.split('\n\n');

  return paragraphs.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    // Check for section headings (lines that are text without - prefix and not empty, followed by more content)
    // The pattern: short text on its own line followed by more text
    const lines = trimmed.split('\n');

    // If the block starts with something that looks like a heading (no special chars, short line)
    // and has more content after it
    const firstLine = lines[0];
    const restLines = lines.slice(1);

    const isHeading =
      firstLine.length < 60 &&
      !firstLine.startsWith('-') &&
      !firstLine.startsWith('*') &&
      restLines.length > 0;

    if (isHeading) {
      return (
        <div key={idx} className="mt-8 mb-4">
          <h2 className="font-serif text-xl text-foreground mb-3">{firstLine}</h2>
          {restLines.length > 0 && (
            <div>
              {restLines.map((line, liIdx) => {
                const lineTrimmed = line.trim();
                if (!lineTrimmed) return null;

                // List items
                if (lineTrimmed.startsWith('- ')) {
                  return (
                    <li key={liIdx} className="flex items-start gap-2 ml-2 text-muted-foreground font-light leading-relaxed text-sm">
                      <span className="text-gold mt-1.5 text-[8px] flex-shrink-0">◆</span>
                      <span dangerouslySetInnerHTML={{ __html: formatInline(lineTrimmed.slice(2)) }} />
                    </li>
                  );
                }

                // Numbered items
                if (/^\d+\.\s/.test(lineTrimmed)) {
                  const num = lineTrimmed.match(/^(\d+)\./)?.[1] || '';
                  const text = lineTrimmed.replace(/^\d+\.\s/, '');
                  return (
                    <li key={liIdx} className="flex items-start gap-2 ml-2 text-muted-foreground font-light leading-relaxed text-sm">
                      <span className="text-gold font-serif font-semibold text-xs mt-0.5 flex-shrink-0">
                        {num}.
                      </span>
                      <span>{text}</span>
                    </li>
                  );
                }

                return (
                  <p
                    key={liIdx}
                    className="text-muted-foreground font-light leading-relaxed text-sm my-2"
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
        <ul key={idx} className="space-y-2 my-4 ml-2">
          {lines.map((line, liIdx) => (
            <li key={liIdx} className="flex items-start gap-2 text-muted-foreground font-light leading-relaxed text-sm">
              <span className="text-gold mt-1.5 text-[8px] flex-shrink-0">◆</span>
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
        className="text-muted-foreground font-light leading-relaxed text-sm my-3"
        dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
      />
    );
  });
}

function formatInline(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground font-medium">$1</strong>');
}

function PageHero({ title }: { title: string }) {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-background" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <button
            onClick={() => {
              window.location.hash = '';
            }}
            className="flex items-center gap-2 text-white/50 hover:text-white/80 text-sm font-light transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l&apos;accueil
          </button>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-3xl sm:text-4xl text-white tracking-tight"
        >
          {title}
        </motion.h1>
      </div>
    </section>
  );
}

export default function LegalPages({ slug }: LegalPagesProps) {
  const { navigate } = useRouter();

  const contentKey = LEGAL_SLUG_MAP[slug];
  const legalData = useMemo(
    () => (contentKey ? LEGAL_CONTENT[contentKey] : null),
    [contentKey]
  );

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
            <ArrowLeft className="w-4 h-4" />
            Retour à l&apos;accueil
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <PageHero title={legalData.title} />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            {/* Content */}
            <div className="bg-white border border-border/50 rounded-sm p-6 sm:p-10">
              {renderLegalContent(legalData.content)}
            </div>

            {/* Footer links */}
            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-3 text-sm text-muted-foreground font-light">
              <span className="text-muted-foreground/50">Pages légales :</span>
              {Object.entries(LEGAL_SLUG_MAP).map(([s, key]) => {
                const data = LEGAL_CONTENT[key];
                const isActive = s === slug;
                return (
                  <button
                    key={s}
                    onClick={() => navigate(s)}
                    className={`transition-colors duration-200 hover:text-gold ${
                      isActive ? 'text-foreground font-medium' : ''
                    }`}
                  >
                    {data.title}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
