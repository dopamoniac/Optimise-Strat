'use client';

import { useMemo } from 'react';

interface Particle {
  id: number;
  size: number;
  left: string;
  delay: string;
  duration: string;
  opacity: number;
}

const PARTICLE_COUNT = 18;

/**
 * GoldParticles — subtle animated gold particles floating in the background.
 * Uses pure CSS animations with @keyframes for performance.
 * Only show on hero section and final CTA section.
 * Very subtle (opacity 0.1-0.2) to not distract.
 */
export function GoldParticles() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      size: 2 + Math.random() * 4, // 2-6px
      left: `${5 + Math.random() * 90}%`, // spread across width
      delay: `${Math.random() * 15}s`, // staggered start
      duration: `${12 + Math.random() * 18}s`, // 12-30s duration
      opacity: 0.1 + Math.random() * 0.12, // 0.1-0.22
    }));
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="gold-particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: p.left,
            bottom: '-10px',
            opacity: p.opacity,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
