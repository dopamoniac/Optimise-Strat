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

// Deterministic seeded pseudo-random for consistent SSR/CSR values
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateParticles(seed: number): Particle[] {
  const rng = seededRandom(seed);
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    size: 2 + rng() * 4,
    left: `${(5 + rng() * 90).toFixed(2)}%`,
    delay: `${(rng() * 15).toFixed(2)}s`,
    duration: `${(12 + rng() * 18).toFixed(2)}s`,
    opacity: 0.1 + rng() * 0.12,
  }));
}

/**
 * GoldParticles — subtle animated gold particles floating in the background.
 * Uses pure CSS animations with @keyframes for performance.
 * Uses a seeded PRNG for deterministic values — no hydration mismatch.
 */
export function GoldParticles({ seed = 42 }: { seed?: number }) {
  const particles = useMemo(() => generateParticles(seed), [seed]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="gold-particle"
          style={{
            width: `${p.size.toFixed(2)}px`,
            height: `${p.size.toFixed(2)}px`,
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
