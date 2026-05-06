'use client';

import { motion } from 'framer-motion';
import { LogoMark } from '@/components/luxury/LogoMark';

/**
 * PageSkeleton — Premium loading skeleton for page transitions.
 * Features OPTIMISE logo, gold progress line, and pulsing gold dot.
 */
export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-ivory relative overflow-hidden">
      {/* Gold progress line at top */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px]">
        <motion.div
          className="h-full bg-gradient-to-r from-gold via-gold-light to-gold"
          initial={{ width: '0%' }}
          animate={{ width: '70%' }}
          transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
          style={{ originX: 0 }}
        />
      </div>

      {/* Centered logo loader */}
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6"
        >
          {/* Logo */}
          <LogoMark className="w-16 h-16 [&_circle]:stroke-gold [&_line]:stroke-gold" />

          {/* Pulsing gold dot */}
          <div className="relative flex items-center justify-center h-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-gold"
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.8, 0.3, 0.8],
              }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
            />
            <motion.div
              className="absolute w-6 h-6 rounded-full border border-gold/20"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.3, 0, 0.3],
              }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
            />
          </div>

          {/* Brand name */}
          <p className="font-serif text-sm tracking-[0.2em] text-gold/40 uppercase">
            Chargement
          </p>
        </motion.div>
      </div>

      {/* Skeleton Hero */}
      <div className="relative bg-deep-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40">
          <div className="max-w-2xl space-y-6">
            {/* Hero title skeleton */}
            <div className="space-y-3">
              <div className="h-4 w-24 rounded-sm bg-[#E9E1D2]/20 animate-pulse" />
              <div className="h-12 w-full rounded-sm bg-[#E9E1D2]/20 animate-pulse" />
              <div className="h-12 w-3/4 rounded-sm bg-[#E9E1D2]/15 animate-pulse [animation-delay:150ms]" />
            </div>
            {/* Hero description skeleton */}
            <div className="space-y-2">
              <div className="h-4 w-full rounded-sm bg-[#E9E1D2]/10 animate-pulse [animation-delay:200ms]" />
              <div className="h-4 w-5/6 rounded-sm bg-[#E9E1D2]/10 animate-pulse [animation-delay:300ms]" />
              <div className="h-4 w-2/3 rounded-sm bg-[#E9E1D2]/8 animate-pulse [animation-delay:400ms]" />
            </div>
            {/* Hero CTA skeleton */}
            <div className="flex gap-4 pt-4">
              <div className="h-11 w-48 rounded-sm bg-[#E9E1D2]/15 animate-pulse [animation-delay:250ms]" />
              <div className="h-11 w-40 rounded-sm bg-[#E9E1D2]/10 animate-pulse [animation-delay:350ms]" />
            </div>
          </div>
        </div>

        {/* Hero decorative skeleton */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 rounded-full bg-[#E9E1D2]/5 animate-pulse hidden lg:block" />
      </div>

      {/* Skeleton Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Section header skeleton */}
        <div className="text-center space-y-4 mb-16">
          <div className="h-3 w-16 mx-auto rounded-sm bg-[#E9E1D2]/15 animate-pulse" />
          <div className="h-8 w-64 mx-auto rounded-sm bg-[#E9E1D2]/15 animate-pulse [animation-delay:100ms]" />
          <div className="h-4 w-96 max-w-full mx-auto rounded-sm bg-[#E9E1D2]/10 animate-pulse [animation-delay:200ms]" />
        </div>

        {/* Skeleton Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="bg-white rounded-sm p-6 border border-gold/10 shadow-sm space-y-4"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Card icon skeleton */}
              <div className="w-12 h-12 rounded-full bg-[#E9E1D2]/15 animate-pulse" />
              {/* Card title skeleton */}
              <div className="space-y-2">
                <div className="h-5 w-3/4 rounded-sm bg-[#E9E1D2]/15 animate-pulse [animation-delay:150ms]" />
                <div className="h-3 w-full rounded-sm bg-[#E9E1D2]/10 animate-pulse [animation-delay:200ms]" />
                <div className="h-3 w-5/6 rounded-sm bg-[#E9E1D2]/8 animate-pulse [animation-delay:250ms]" />
              </div>
              {/* Card CTA skeleton */}
              <div className="h-3 w-24 rounded-sm bg-[#E9E1D2]/12 animate-pulse [animation-delay:300ms]" />
            </div>
          ))}
        </div>

        {/* Second section skeleton */}
        <div className="mt-24">
          <div className="text-center space-y-4 mb-12">
            <div className="h-3 w-20 mx-auto rounded-sm bg-[#E9E1D2]/15 animate-pulse [animation-delay:200ms]" />
            <div className="h-8 w-72 mx-auto rounded-sm bg-[#E9E1D2]/15 animate-pulse [animation-delay:300ms]" />
          </div>

          {/* Skeleton text blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                className="flex gap-4 p-5 rounded-sm border border-gold/5"
                style={{ animationDelay: `${(i + 3) * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-full bg-[#E9E1D2]/12 animate-pulse flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-2/3 rounded-sm bg-[#E9E1D2]/15 animate-pulse [animation-delay:100ms]" />
                  <div className="h-3 w-full rounded-sm bg-[#E9E1D2]/8 animate-pulse [animation-delay:200ms]" />
                  <div className="h-3 w-4/5 rounded-sm bg-[#E9E1D2]/6 animate-pulse [animation-delay:300ms]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skeleton CTA Section */}
      <div className="bg-charcoal py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-5">
          <div className="h-8 w-96 max-w-full mx-auto rounded-sm bg-[#E9E1D2]/10 animate-pulse" />
          <div className="h-4 w-72 max-w-full mx-auto rounded-sm bg-[#E9E1D2]/8 animate-pulse [animation-delay:150ms]" />
          <div className="h-11 w-56 mx-auto rounded-sm bg-[#E9E1D2]/12 animate-pulse [animation-delay:250ms]" />
        </div>
      </div>
    </div>
  );
}
