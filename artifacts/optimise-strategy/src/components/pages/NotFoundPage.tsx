'use client';

import { motion } from 'framer-motion';
import { Home, Briefcase, MessageSquare, BookOpen, ChevronRight } from 'lucide-react';
import { useRouter } from '@/lib/router';

const SUGGESTIONS = [
  { label: 'Accueil', hash: '', icon: Home },
  { label: 'Services', hash: 'services', icon: Briefcase },
  { label: 'Contact', hash: 'contact', icon: MessageSquare },
  { label: 'Blog', hash: 'blog', icon: BookOpen },
];

export default function NotFoundPage() {
  const { navigate } = useRouter();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ivory px-4">
      {/* Decorative gold elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Large outer circle */}
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.06]" />
        {/* Medium circle */}
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.08]" />
        {/* Small inner circle */}
        <div className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.12]" />
        {/* Decorative lines */}
        <div className="absolute left-0 top-[30%] h-px w-full bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        <div className="absolute left-0 top-[70%] h-px w-full bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        <div className="absolute left-[20%] top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/[0.06] to-transparent" />
        <div className="absolute left-[80%] top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/[0.06] to-transparent" />
        {/* Corner accents */}
        <div className="absolute left-8 top-8 h-16 w-16 border-l border-t border-gold/20" />
        <div className="absolute bottom-8 right-8 h-16 w-16 border-b border-r border-gold/20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center max-w-lg mx-auto"
      >
        {/* Large 404 number with animated gold ring behind it */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative inline-block"
        >
          {/* Animated gold ring behind the number */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.4 }}
          >
            <motion.div
              className="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full border border-gold/15"
              animate={{
                rotate: 360,
                scale: [1, 1.03, 1],
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
              }}
            />
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.6 }}
          >
            <motion.div
              className="w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full border border-dashed border-gold/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>

          {/* The 404 number with gold shimmer */}
          <span
            className="relative block font-serif text-8xl md:text-9xl font-light leading-none tracking-tighter sm:tracking-tight"
          >
            {/* Shimmer overlay */}
            <motion.span
              className="absolute inset-0 gold-shimmer bg-clip-text opacity-30"
              animate={{ opacity: [0.2, 0.45, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden
              style={{
                background: 'linear-gradient(90deg, #B5892E, #D6B76A, #F0DCA0, #D6B76A, #B5892E)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              404
            </motion.span>
            <span
              className="relative"
              style={{
                background: 'linear-gradient(135deg, #B5892E 0%, #D6B76A 40%, #F0DCA0 60%, #D6B76A 80%, #B5892E 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              404
            </span>
          </span>
        </motion.div>

        {/* Gold divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="mx-auto my-8 h-px w-24 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        />

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
          className="font-serif text-2xl font-light tracking-tight text-foreground sm:text-3xl md:text-4xl"
        >
          Page introuvable
        </motion.h1>

        {/* Empathetic description */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
          className="mx-auto mt-6 max-w-md text-base leading-[1.75] text-muted-foreground md:text-[17px]"
        >
          Il semble que la page que vous cherchez ait été déplacée ou n&apos;existe plus.
          <br className="hidden sm:block" />
          {' '}Ne vous inquiétez pas, nous sommes là pour vous aider à retrouver votre chemin.
        </motion.p>

        {/* Suggestions section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 1.0 }}
          className="mt-10"
        >
          <p className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-gold mb-4">
            Suggestions
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {SUGGESTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.hash}
                  onClick={() => navigate(item.hash)}
                  className="group flex items-center gap-3 p-3.5 sm:p-4 rounded-sm bg-white/70 border border-border/50 hover:border-gold/20 hover:bg-white transition-all duration-300 text-left shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                >
                  <div className="w-8 h-8 rounded-full bg-gold/8 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/15 transition-colors duration-300">
                    <Icon className="w-3.5 h-3.5 text-gold" strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-sm font-sans text-graphite group-hover:text-gold transition-colors duration-200 truncate">
                      {item.label}
                    </span>
                    <ChevronRight className="w-3 h-3 text-muted-foreground/30 group-hover:text-gold group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Primary CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
          className="mt-10"
        >
          <button
            onClick={() => navigate('')}
            className="btn-sweep btn-ripple inline-flex items-center gap-3 rounded-lg bg-gold px-8 py-4 text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20 border border-gold/20"
          >
            <Home className="h-4 w-4" />
            Retour à l&apos;accueil
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
