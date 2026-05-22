'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function ReadingProgress() {
  const targetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const findArticle = () => {
      targetRef.current = document.querySelector('article') as HTMLElement;
    };
    findArticle();
    const id = requestAnimationFrame(findArticle);
    return () => cancelAnimationFrame(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Hide at top (0%) and bottom (100%) with smooth opacity
  const opacity = useTransform(scrollYProgress, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left"
      style={{
        scaleX,
        opacity,
        background: 'linear-gradient(90deg, #B5892E, #D6B76A, #E9C878)',
      }}
    />
  );
}
