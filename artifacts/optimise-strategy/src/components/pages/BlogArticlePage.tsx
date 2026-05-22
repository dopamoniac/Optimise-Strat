'use client';

import { useMemo, useState, useCallback } from 'react';
import { motion , type Variants} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Linkedin,
  Twitter,
  Mail,
  User,
  Link as LinkIcon,
  Check,
} from 'lucide-react';
import { BLOG_POSTS } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

interface BlogArticlePageProps {
  slug: string;
}

interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

interface RelatedArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  published: boolean;
}

function extractHeadings(content: string): HeadingItem[] {
  const headings: HeadingItem[] = [];
  const paragraphs = content.split('\n\n');
  let h2Count = 0;
  paragraphs.forEach((block) => {
    const trimmed = block.trim();
    if (trimmed.startsWith('## ')) {
      h2Count++;
      const text = trimmed.slice(3);
      headings.push({ id: `heading-${h2Count}`, text, level: 2 });
    }
    if (trimmed.startsWith('### ')) {
      h2Count++;
      const text = trimmed.slice(4);
      headings.push({ id: `heading-${h2Count}`, text, level: 3 });
    }
  });
  return headings;
}

function renderContent(content: string) {
  const paragraphs = content.split('\n\n');
  let h2Count = 0;

  return paragraphs.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    // H2 heading
    if (trimmed.startsWith('## ')) {
      h2Count++;
      return (
        <h2
          key={idx}
          id={`heading-${h2Count}`}
          className="font-serif text-2xl sm:text-3xl text-foreground mt-14 mb-6 tracking-tight scroll-mt-28"
        >
          {trimmed.slice(3)}
        </h2>
      );
    }

    // H3 heading
    if (trimmed.startsWith('### ')) {
      h2Count++;
      return (
        <h3
          key={idx}
          id={`heading-${h2Count}`}
          className="font-serif text-xl sm:text-2xl text-foreground mt-10 mb-4 scroll-mt-28"
        >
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
                <span className="text-muted-foreground leading-relaxed font-light text-[15px]" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(text) }} />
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
                <span className="text-muted-foreground leading-relaxed font-light text-[15px]" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(text) }} />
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
        className="text-muted-foreground leading-[1.85] font-light text-[17px] my-6"
        dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }}
      />
    );
  });
}

function formatInlineMarkdown(text: string): string {
  let result = text.replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground font-medium">$1</strong>');
  return result;
}

/* ── Share buttons with copy link + glass-morphism row ── */
function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const encodedTitle = encodeURIComponent(title);
  const url = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  return (
    <div className="glass-card rounded-xl p-5">
      <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-4">
        Partager cet article
      </p>
      <div className="flex items-center gap-3">
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-lg glass-card hover:bg-gold/15 flex items-center justify-center transition-colors duration-200 click-scale"
          aria-label="Partager sur LinkedIn"
        >
          <Linkedin className="w-4 h-4 text-gold" />
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-lg glass-card hover:bg-gold/15 flex items-center justify-center transition-colors duration-200 click-scale"
          aria-label="Partager sur X / Twitter"
        >
          <Twitter className="w-4 h-4 text-gold" />
        </a>
        <a
          href={`mailto:?subject=${encodedTitle}&body=${url}`}
          className="w-10 h-10 rounded-lg glass-card hover:bg-gold/15 flex items-center justify-center transition-colors duration-200 click-scale"
          aria-label="Partager par email"
        >
          <Mail className="w-4 h-4 text-gold" />
        </a>
        <button
          onClick={handleCopyLink}
          className="w-10 h-10 rounded-lg glass-card hover:bg-gold/15 flex items-center justify-center transition-colors duration-200 click-scale relative"
          aria-label="Copier le lien"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-500" />
          ) : (
            <LinkIcon className="w-4 h-4 text-gold" />
          )}
        </button>
        {copied && (
          <motion.span
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs text-emerald-600 font-medium"
          >
            Copié !
          </motion.span>
        )}
      </div>
    </div>
  );
}

/* ── TOC Sidebar with gold left border (desktop only) ── */
function TableOfContents({
  headings,
}: {
  headings: HeadingItem[];
}) {
  const [activeId, setActiveId] = useState<string>('');

  // Track active heading on scroll
  useMemo(() => {
    if (typeof window === 'undefined' || headings.length === 0) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      let currentId = '';

      for (const heading of headings) {
        const el = document.getElementById(heading.id);
        if (el && el.offsetTop <= scrollPos) {
          currentId = heading.id;
        }
      }
      setActiveId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <div className="hidden lg:block">
      <div className="border-l-2 border-gold/40 pl-5 mb-6">
        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4 font-semibold">
          Sommaire
        </p>
        <nav aria-label="Table des matières">
          <ul className="space-y-2.5">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  className={`text-sm leading-snug transition-colors duration-200 block py-0.5 ${
                    activeId === heading.id
                      ? 'text-gold font-medium'
                      : heading.level === 3
                        ? 'text-muted-foreground/60 hover:text-gold/80'
                        : 'text-foreground/70 hover:text-gold'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(heading.id);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

/* ── Author Box with glass-card ── */
function AuthorBox() {
  return (
    <div className="glass-card rounded-xl p-6 mt-6">
      <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4 font-semibold">Auteur</p>
      <div className="w-8 h-[1px] bg-gradient-to-r from-gold/40 to-transparent mb-5" />
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0">
          <User className="w-5 h-5 text-gold" />
        </div>
        <div>
          <p className="font-serif text-foreground text-sm">Rédigé par l&apos;équipe OPTIMISE Strategy</p>
          <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
            Conseil en architectures juridiques et fiscales sur mesure depuis 2004.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Related Article Card ── */
function RelatedArticleCard({ article, onNavigate }: { article: RelatedArticle; onNavigate: (slug: string) => void }) {
  return (
    <button
      onClick={() => onNavigate(article.slug)}
      className="card-gold-border card-hover-lift card-hover-lift rounded-xl p-5 text-left group w-full"
    >
      <span className="tag-luxury mb-3 inline-block">{article.category}</span>
      <h4 className="font-serif text-foreground text-sm leading-snug group-hover:text-gold transition-colors duration-300 mb-2">
        {article.title}
      </h4>
      <p className="text-muted-foreground/70 text-xs font-light leading-relaxed line-clamp-2">
        {article.excerpt}
      </p>
    </button>
  );
}

export default function BlogArticlePage({ slug }: BlogArticlePageProps) {
  const { navigate } = useRouter();

  const article = useMemo(() => BLOG_POSTS.find((p) => p.slug === slug), [slug]);

  const otherArticles = useMemo(
    () => BLOG_POSTS.filter((p) => p.slug !== slug && p.published).slice(0, 3),
    [slug]
  );

  const headings = useMemo(
    () => (article ? extractHeadings(article.content) : []),
    [article]
  );

  // Estimate reading time
  const readingTime = useMemo(() => {
    if (!article) return '';
    const wordCount = article.content.split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(wordCount / 200));
    return `${minutes} min de lecture`;
  }, [article]);

  const handleArticleNavigate = useCallback((articleSlug: string) => {
    navigate(`blog/${articleSlug}`);
  }, [navigate]);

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
    <div className="min-h-screen bg-background pattern-diagonal">
      {/* Hero */}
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
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <button
              onClick={() => {
                window.history.pushState(null, '', '/blog');
                dispatchEvent(new PopStateEvent('popstate'));
              }}
              className="flex items-center gap-2 text-white/50 hover:text-white/80 text-sm font-light transition-colors duration-300 mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux actualités
            </button>
          </motion.div>

          {/* Category tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5"
          >
            <span className="tag-luxury bg-gold/20 text-gold-light border-gold/30">
              {article.category}
            </span>
          </motion.div>

          {/* Title with heading-glow */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-6 heading-glow"
          >
            {article.title}
          </motion.h1>

          {/* Meta: reading time badge & date */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex items-center gap-4 text-white/40 text-sm"
          >
            <span className="badge-gold bg-white/10 text-gold-light border-white/10">
              <Clock className="w-3 h-3" />
              {readingTime}
            </span>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Article de fond</span>
            </div>
          </motion.div>
        </div>
      </section>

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
              <RevealOnScroll>
                <div className="border-l-2 border-gold/40 pl-6 mb-10">
                  <p className="font-serif text-xl text-foreground/80 leading-relaxed italic">
                    {article.excerpt}
                  </p>
                </div>
              </RevealOnScroll>

              {/* Editorial divider */}
              <div className="editorial-divider mb-10">
                <span className="text-gold text-xs">◆</span>
              </div>

              {/* Content */}
              <RevealOnScroll delay={0.1}>
                <div className="prose-custom">{renderContent(article.content)}</div>
              </RevealOnScroll>

              {/* Share buttons */}
              <div className="mt-14">
                <ShareButtons title={article.title} />
              </div>

              {/* Bottom CTA */}
              <div className="mt-14 pt-8 border-t border-border/30">
                <div className="glass-card-dark rounded-xl p-8 sm:p-10 text-center">
                  <h3 className="font-serif text-xl sm:text-2xl text-white mb-3">
                    Besoin d&apos;un conseil ?
                  </h3>
                  <p className="text-white/60 text-sm font-light mb-6 max-w-md mx-auto leading-relaxed">
                    Réservez un audit stratégique pour analyser votre situation et identifier les leviers d&apos;optimisation.
                  </p>
                  <button
                    onClick={() => navigate('contact')}
                    className="btn-sweep btn-ripple btn-gold-glow inline-flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-sm text-sm font-medium"
                  >
                    Prendre rendez-vous
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Articles similaires — bottom section */}
              {otherArticles.length > 0 && (
                <RevealOnScroll delay={0.2}>
                  <div className="mt-16 pt-12 border-t border-border/30">
                    <h2 className="font-serif text-2xl text-foreground mb-8">
                      Articles similaires
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {otherArticles.map((other) => (
                        <RelatedArticleCard
                          key={other.slug}
                          article={other}
                          onNavigate={handleArticleNavigate}
                        />
                      ))}
                    </div>
                  </div>
                </RevealOnScroll>
              )}
            </motion.article>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full lg:w-80 flex-shrink-0"
            >
              <div className="lg:sticky lg:top-24">
                {/* Table of Contents */}
                <TableOfContents headings={headings} />

                {/* Author */}
                <AuthorBox />

                {/* Quick audit CTA */}
                <div className="mt-6 glass-card-dark rounded-xl p-6">
                  <p className="text-white font-serif text-lg mb-2">Audit stratégique</p>
                  <p className="text-white/50 text-xs font-light mb-4 leading-relaxed">
                    Analysez votre situation avec un consultant dédié.
                  </p>
                  <button
                    onClick={() => navigate('contact')}
                    className="w-full btn-sweep btn-ripple btn-gold-glow bg-gold text-white py-2.5 rounded-sm text-sm font-medium"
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
