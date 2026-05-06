'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import { useRouter } from '@/lib/router';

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
        className="relative z-10 text-center"
      >
        {/* Large 404 number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <span className="block font-serif text-[8rem] font-light leading-none tracking-tight sm:text-[10rem] md:text-[12rem] lg:text-[14rem]"
            style={{
              background: 'linear-gradient(135deg, #B5892E 0%, #D6B76A 40%, #F0DCA0 60%, #D6B76A 80%, #B5892E 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            404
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

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
          className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          La page que vous recherchez n&apos;existe pas ou a été déplacée.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 1.0 }}
          className="mt-10"
        >
          <button
            onClick={() => {
              window.location.hash = '';
            }}
            className="btn-sweep inline-flex items-center gap-3 rounded-lg bg-gold px-8 py-4 text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
          >
            <Home className="h-4 w-4" />
            Retour à l&apos;accueil
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
