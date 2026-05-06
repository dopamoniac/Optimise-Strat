'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/lib/constants';
import { useRouter } from '@/lib/router';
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

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Actualités & insights"
        subtitle="Analyses, conseils et perspectives sur la structuration d'entreprise"
      />

      {/* Category filter tabs */}
      <section className="py-8 border-b border-border/30 sticky top-0 bg-background/95 backdrop-blur-sm z-10">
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
                    layoutId="blog-category"
                    className="absolute inset-0 bg-gold-muted/60 border border-gold/20 rounded-sm"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog posts grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPosts.map((post, i) => (
                <motion.article
                  key={post.slug}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                  onClick={() => navigate(`blog/${post.slug}`)}
                  className="card-gold-glow group bg-white border border-border/50 rounded-sm overflow-hidden cursor-pointer hover:border-gold/30 transition-all duration-300"
                >
                  {/* Colored top accent */}
                  <div className="h-1 bg-gradient-to-r from-gold/60 via-gold to-gold/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="p-6">
                    <Badge
                      variant="secondary"
                      className="text-xs font-light mb-4 bg-gold-muted/50 text-gold hover:bg-gold-muted/70 border-0"
                    >
                      {post.category}
                    </Badge>

                    <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-gold transition-colors duration-300 leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed font-light mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-2 text-gold text-sm font-medium">
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        Lire l&apos;article
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </motion.article>
              ))}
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
