'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { Badge } from '@/components/ui/badge';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger = {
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
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-background" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Gold decorative circles */}
      <div className="absolute top-16 right-[-60px] w-[200px] h-[200px] rounded-full border border-gold/10 hidden lg:block" />
      <div className="absolute bottom-8 right-[-30px] w-[140px] h-[140px] rounded-full border border-gold/[0.06] hidden lg:block" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-gold-light text-sm tracking-[0.3em] uppercase mb-4 font-light"
        >
          Blog &amp; Insights
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight"
        >
          {title}
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-20 h-[1px] mx-auto mb-6 bg-gradient-to-r from-transparent via-gold to-transparent"
        />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/60 text-lg max-w-2xl mx-auto font-light leading-relaxed"
        >
          {subtitle}
        </motion.p>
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

      {/* Blog posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  className="card-gold-glow card-luxury group bg-white border border-border/50 rounded-sm overflow-hidden cursor-pointer hover:border-gold/30 transition-all duration-300 mb-12"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-5">
                    {/* Left decorative panel */}
                    <div className="lg:col-span-2 bg-gradient-to-br from-charcoal via-graphite to-charcoal relative overflow-hidden p-8 sm:p-10 flex flex-col justify-center min-h-[260px]">
                      <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full border border-gold/15" />
                      <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full border border-gold/10" />
                      <div className="relative">
                        <div className="flex items-center gap-3 mb-4">
                          <Badge className="text-xs font-light bg-gold/20 text-gold-light border border-gold/30 hover:bg-gold/30">
                            {featuredPost.category}
                          </Badge>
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
                      <Badge
                        variant="secondary"
                        className="text-xs font-light mb-4 bg-gold-muted/50 text-gold border-0 border-l-2 border-l-gold pl-3 rounded-none lg:hidden self-start"
                      >
                        {featuredPost.category}
                      </Badge>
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
                          <Clock className="w-3.5 h-3.5" />
                          <span>{getReadingTime(featuredPost.content)}</span>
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
                      className="card-gold-glow card-luxury group bg-white border border-border/50 rounded-sm overflow-hidden cursor-pointer hover:border-gold/30 transition-all duration-300"
                    >
                      {/* Colored top accent */}
                      <div className="h-[2px] bg-gradient-to-r from-gold/60 via-gold to-gold/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <Badge
                            variant="secondary"
                            className="text-xs font-light bg-gold-muted/50 text-gold border-0 border-l-2 border-l-gold pl-3 rounded-none"
                          >
                            {post.category}
                          </Badge>
                          <div className="flex items-center gap-1 text-muted-foreground/50 text-xs">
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
