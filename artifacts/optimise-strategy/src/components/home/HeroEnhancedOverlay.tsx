'use client';

import { useCallback, useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface MousePos {
  x: number;
  y: number;
}

interface Orb {
  size: number;
  speed: number; // lower = slower easing
  initialX: number;
  initialY: number;
}

const ORBS: Orb[] = [
  { size: 300, speed: 0.12, initialX: 50, initialY: 50 },
  { size: 500, speed: 0.06, initialX: 50, initialY: 50 },
  { size: 700, speed: 0.03, initialX: 50, initialY: 50 },
];

/**
 * HeroEnhancedOverlay — mouse-following gold light orbs for the hero section.
 * Only renders on desktop (lg+). Uses requestAnimationFrame-based lerping
 * so each orb follows the cursor at a different easing speed.
 */
export default function HeroEnhancedOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<MousePos>({ x: 50, y: 50 });
  const currentPositions = useRef<MousePos[]>(
    ORBS.map((o) => ({ x: o.initialX, y: o.initialY }))
  );
  const rafRef = useRef<number>(0);
  const [orbPositions, setOrbPositions] = useState<MousePos[]>(
    ORBS.map((o) => ({ x: o.initialX, y: o.initialY }))
  );

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    targetRef.current = { x, y };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('mousemove', handleMouseMove);
    containerRef.current = container;

    // Animation loop — lerp each orb toward the target
    const tick = () => {
      let needsUpdate = false;
      const next = currentPositions.current.map((pos, i) => {
        const { speed } = ORBS[i];
        const dx = targetRef.current.x - pos.x;
        const dy = targetRef.current.y - pos.y;
        if (Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01) {
          needsUpdate = true;
          return { x: pos.x + dx * speed, y: pos.y + dy * speed };
        }
        return pos;
      });
      currentPositions.current = next;
      if (needsUpdate) {
        setOrbPositions([...next]);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouseMove]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 hidden lg:block"
      aria-hidden="true"
    >
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orbPositions[i].x}%`,
            top: `${orbPositions[i].y}%`,
            transform: 'translate(-50%, -50%)',
            background:
              'radial-gradient(circle, rgba(181,137,46,0.08) 0%, transparent 70%)',
            borderRadius: '50%',
            willChange: 'left, top',
          }}
        />
      ))}
    </div>
  );
}
