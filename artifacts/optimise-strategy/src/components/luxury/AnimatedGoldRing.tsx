'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedGoldRingProps {
  size?: number;
  className?: string;
}

export function AnimatedGoldRing({ size = 120, className }: AnimatedGoldRingProps) {
  const half = size / 2;
  const radius = (size - 4) / 2;

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      {/* Static base ring */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        className="absolute inset-0"
      >
        <circle
          cx={half}
          cy={half}
          r={radius}
          stroke="#B5892E"
          strokeWidth="1"
          opacity="0.2"
        />
      </svg>

      {/* Rotating arc */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        className="absolute inset-0"
        style={{ animation: 'gold-ring-rotate 12s linear infinite' }}
      >
        <circle
          cx={half}
          cy={half}
          r={radius}
          stroke="#B5892E"
          strokeWidth="1.5"
          strokeDasharray={`${Math.PI * radius * 0.3} ${Math.PI * radius * 0.7}`}
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>

      {/* Pulsing glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          width: size,
          height: size,
          boxShadow: '0 0 20px rgba(181, 137, 46, 0.15)',
        }}
        initial={{ opacity: 0.3, scale: 0.95 }}
        animate={{ opacity: [0.3, 0.5, 0.3], scale: [0.97, 1.02, 0.97] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
