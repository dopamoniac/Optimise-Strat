'use client';

import { useState } from 'react';
import { motion, AnimatePresence , type Variants} from 'framer-motion';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/** Estimate reading time: ~200 words/min in French */
function getReadingTime(content: string): string {
  const words = content.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min`;
}

function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section
      className="relative overflow-hidden bg-[#0F0F0F]"
      style={{ minHeight: 'clamp(300px, 40vw, 540px)' }}
    >
      {/* Hero image — full bleed, WebP with PNG fallback */}
      <picture>
        <source srcSet="/images/actualites-hero.webp" type="image/webp" />
        <img
          src="/images/actualites-hero.png"
          alt=""
          aria-hidden="true"
          width={1920}
          height={640}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center center', display: 'block' }}
          draggable={false}
        />
      </picture>

      {/* Dark overlay for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(15,15,15,0.60) 0%, rgba(15,15,15,0.35) 42%, rgba(15,15,15,0.60) 78%, rgba(15,15,15,0.90) 100%)',
        }}
      />
      {/* Gold radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 55%, rgba(184,146,42,0.05) 0%, transparent 70%)' }}
      />

      {/* Text */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-14 sm:py-24"
        style={{ minHeight: 'inherit' }}
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
          <div className="mb-8 sm:mb-10 flex items-center justify-center gap-4">
            <div className="h-px w-10" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.55))' }} />
            <span className="text-[10px] sm:text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] text-gold">Blog &amp; Insights</span>
            <div className="h-px w-10" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.55))' }} />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-extralight tracking-tight leading-[1.06] text-[#EDE8DF]">
            {title}
          </h1>
          <div className="mx-auto mt-6" style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, rgba(184,146,42,0.7), transparent)' }} />
          <p className="mt-5 text-sm font-light leading-[1.9] max-w-xl mx-auto" style={{ color: 'rgba(237,232,223,0.55)' }}>
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { navigate } = useRouter();

  const allCategories = ['All', ...BLOG_CATEGORIES];

  const filteredPosts =
    activeCategory === 'All'
      ? BLOG_POSTS.filter((p) => p.published)
      : BLOG_POSTS.filter((p) => p.published && p.category === activeCategory);

  // Featured article = first of filtered
  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null;
  const remainingPosts = featuredPost ? filteredPosts.slice(1) : [];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Actualités & insights"
        subtitle="Analyses, conseils et perspectives sur la structuration d'entreprise"
      />
      {/* Category filter tabs */}
      <section className="py-6 border-b border-border/30 sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 text-sm rounded-sm whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat
                    ? 'text-charcoal font-medium'
                    : 'text-muted-foreground hover:text-foreground font-light'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="blog-category-underline"
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-gold rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {/* Blog posts with diagonal pattern background */}
      <section className="py-16 relative">
        <div className="absolute inset-0 pattern-diagonal pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Featured article */}
              {featuredPost && (
                <motion.article
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0}
                  onClick={() => navigate(`blog/${featuredPost.slug}`)}
                  className="card-gold-glow card-hover-lift card-gold-border group bg-white border border-border/50 rounded-xl overflow-hidden cursor-pointer hover:border-gold/30 transition-all duration-300 mb-12"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-5">
                    {/* Left decorative panel */}
                    <div className="lg:col-span-2 bg-gradient-to-br from-charcoal via-graphite to-charcoal relative overflow-hidden p-8 sm:p-10 flex flex-col justify-center min-h-[260px]">
                      <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full border border-gold/15" />
                      <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full border border-gold/10" />
                      <div className="relative">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="tag-luxury">
                            {featuredPost.category}
                          </span>
                          <span className="text-white/50 text-xs font-light">
                            Article à la une
                          </span>
                        </div>
                        <p className="text-gold font-serif text-4xl sm:text-5xl font-bold leading-none mb-2">
                          {featuredPost.title.charAt(0)}
                        </p>
                      </div>
                    </div>

                    {/* Right content */}
                    <div className="lg:col-span-3 p-8 sm:p-10 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4 lg:hidden">
                        <span className="tag-luxury">
                          {featuredPost.category}
                        </span>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 group-hover:text-gold transition-colors duration-300 leading-snug">
                        {featuredPost.title}
                      </h2>
                      <p className="text-muted-foreground text-base leading-relaxed font-light mb-6">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gold text-sm font-medium animated-underline">
                          <span>Lire l&apos;article</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground/60 text-xs">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{getReadingTime(featuredPost.content)} de lecture</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )}

              {/* Remaining posts grid */}
              {remainingPosts.length > 0 && (
                <RevealOnScroll>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {remainingPosts.map((post, i) => (
                    <motion.article
                      key={post.slug}
                      variants={fadeUp}
                      initial="hidden"
                      animate="visible"
                      custom={i + 1}
                      onClick={() => navigate(`blog/${post.slug}`)}
                      className="card-gold-glow card-hover-lift card-glass-hover card-luxury group bg-white border border-border/50 rounded-xl overflow-hidden cursor-pointer hover:border-gold/30 transition-all duration-300 card-press"
                    >
                      {/* Colored top accent */}
                      <div className="h-[2px] bg-gradient-to-r from-gold/60 via-gold to-gold/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="p-6 bg-[#100f0d] border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a] border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px]">
                        <div className="flex items-center justify-between mb-4">
                          <span className="tag-luxury">
                            {post.category}
                          </span>
                          <div className="badge-gold flex items-center gap-1 text-gold px-2 py-0.5">
                            <Clock className="w-3 h-3" />
                            <span>{getReadingTime(post.content)}</span>
                          </div>
                        </div>

                        <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-gold transition-colors duration-300 leading-snug">
                          {post.title}
                        </h3>

                        <p className="text-muted-foreground text-sm leading-relaxed font-light mb-6 line-clamp-3">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center gap-2 text-gold text-sm font-medium animated-underline">
                          <span>Lire l&apos;article</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
                </RevealOnScroll>
              )}
            </motion.div>
          </AnimatePresence>

          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground text-lg font-light">
                Aucun article dans cette catégorie pour le moment.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
