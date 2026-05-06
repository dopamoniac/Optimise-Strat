'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { Badge } from '@/components/ui/badge';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

interface BlogArticlePageProps {
  slug: string;
}

function renderContent(content: string) {
  const paragraphs = content.split('\n\n');

  return paragraphs.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    // H2 heading
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={idx} className="font-serif text-2xl sm:text-3xl text-foreground mt-12 mb-6 tracking-tight">
          {trimmed.slice(3)}
        </h2>
      );
    }

    // H3 heading
    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={idx} className="font-serif text-xl sm:text-2xl text-foreground mt-8 mb-4">
          {trimmed.slice(4)}
        </h3>
      );
    }

    // List items (lines starting with - )
    if (trimmed.startsWith('- ') || /^- /m.test(trimmed)) {
      const items = trimmed.split('\n').filter((l) => l.trim().startsWith('- '));
      return (
        <ul key={idx} className="space-y-3 my-6">
          {items.map((item, liIdx) => {
            const text = item.trim().slice(2);
            return (
              <li key={liIdx} className="flex items-start gap-3">
                <span className="text-gold mt-1.5 flex-shrink-0 text-xs">◆</span>
                <span className="text-muted-foreground leading-relaxed font-light" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(text) }} />
              </li>
            );
          })}
        </ul>
      );
    }

    // Numbered list
    if (/^\d+\.\s/m.test(trimmed)) {
      const items = trimmed.split('\n').filter((l) => /^\d+\.\s/.test(l.trim()));
      return (
        <ol key={idx} className="space-y-3 my-6">
          {items.map((item, liIdx) => {
            const text = item.trim().replace(/^\d+\.\s/, '');
            return (
              <li key={liIdx} className="flex items-start gap-3">
                <span className="text-gold font-serif font-semibold mt-0.5 flex-shrink-0 text-sm">
                  {String(liIdx + 1).padStart(2, '0')}
                </span>
                <span className="text-muted-foreground leading-relaxed font-light" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(text) }} />
              </li>
            );
          })}
        </ol>
      );
    }

    // Regular paragraph
    return (
      <p
        key={idx}
        className="text-muted-foreground leading-[1.8] font-light text-[17px] my-5"
        dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }}
      />
    );
  });
}

function formatInlineMarkdown(text: string): string {
  // Bold (**text**)
  let result = text.replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground font-medium">$1</strong>');
  return result;
}

function PageHero({ title, category }: { title: string; category: string }) {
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
              window.location.hash = 'blog';
            }}
            className="flex items-center gap-2 text-white/50 hover:text-white/80 text-sm font-light transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux actualités
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-4"
        >
          <Badge
            variant="secondary"
            className="text-xs font-light bg-gold/20 text-gold-light border-0 backdrop-blur-sm"
          >
            {category}
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight"
        >
          {title}
        </motion.h1>
      </div>
    </section>
  );
}

export default function BlogArticlePage({ slug }: BlogArticlePageProps) {
  const { navigate } = useRouter();

  const article = useMemo(() => BLOG_POSTS.find((p) => p.slug === slug), [slug]);

  const otherArticles = useMemo(
    () => BLOG_POSTS.filter((p) => p.slug !== slug && p.published),
    [slug]
  );

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-serif text-3xl text-foreground mb-4">Article non trouvé</h1>
          <p className="text-muted-foreground mb-8 font-light">
            L&apos;article que vous recherchez n&apos;existe pas ou a été déplacé.
          </p>
          <button
            onClick={() => navigate('blog')}
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux actualités
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <PageHero title={article.title} category={article.category} />

      {/* Article content + Sidebar */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Main content */}
            <motion.article
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
              className="flex-1 max-w-3xl"
            >
              {/* Article excerpt */}
              <div className="border-l-2 border-gold/40 pl-6 mb-10">
                <p className="font-serif text-xl text-foreground/80 leading-relaxed italic">
                  {article.excerpt}
                </p>
              </div>

              {/* Editorial divider */}
              <div className="editorial-divider mb-10">
                <span className="text-gold text-xs">◆</span>
              </div>

              {/* Content */}
              <div className="prose-custom">{renderContent(article.content)}</div>

              {/* Bottom CTA */}
              <div className="mt-16 pt-8 border-t border-border/30">
                <div className="bg-charcoal rounded-sm p-8 text-center">
                  <h3 className="font-serif text-xl text-white mb-3">
                    Besoin d&apos;un conseil personnalisé ?
                  </h3>
                  <p className="text-white/60 text-sm font-light mb-6 max-w-md mx-auto">
                    Réservez un audit stratégique pour analyser votre situation et identifier les leviers d&apos;optimisation.
                  </p>
                  <button
                    onClick={() => navigate('contact')}
                    className="btn-sweep inline-flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-sm text-sm font-medium hover:bg-gold-light transition-colors duration-300"
                  >
                    Réserver un audit
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full lg:w-80 flex-shrink-0"
            >
              <div className="lg:sticky lg:top-24">
                <div className="bg-white border border-border/50 rounded-sm p-6">
                  <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">Articles similaires</p>
                  <div className="w-8 h-[1px] bg-gradient-to-r from-gold/40 to-transparent mb-6" />
                  <div className="space-y-5">
                    {otherArticles.map((other) => (
                      <button
                        key={other.slug}
                        onClick={() => navigate(`blog/${other.slug}`)}
                        className="block text-left group w-full"
                      >
                        <p className="text-sm font-medium text-foreground group-hover:text-gold transition-colors duration-300 leading-snug mb-1.5">
                          {other.title}
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="secondary"
                            className="text-[10px] bg-gold-muted/40 text-gold border-0 font-light"
                          >
                            {other.category}
                          </Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick audit CTA in sidebar */}
                <div className="mt-6 bg-charcoal rounded-sm p-6">
                  <p className="text-white font-serif text-lg mb-2">Audit stratégique</p>
                  <p className="text-white/50 text-xs font-light mb-4 leading-relaxed">
                    Analysez votre situation avec un consultant dédié.
                  </p>
                  <button
                    onClick={() => navigate('contact')}
                    className="w-full btn-sweep bg-gold text-white py-2.5 rounded-sm text-sm font-medium hover:bg-gold-light transition-colors duration-300"
                  >
                    Prendre rendez-vous
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </div>
  );
}
