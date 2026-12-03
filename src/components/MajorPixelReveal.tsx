import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MajorPixelRevealProps {
  revealKey: string;
  cardIndex?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Lightweight Editorial Stagger Reveal for Major Recommendation Cards.
 * Replaces the previous 40-span pixel-matrix DOM overlay with a single GPU-composited
 * opacity + translateY entrance that respects prefers-reduced-motion.
 */
export const MajorPixelReveal: React.FC<MajorPixelRevealProps> = ({
  revealKey,
  cardIndex = 0,
  className = '',
  children,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      key={revealKey}
      layout="position"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: Math.min(cardIndex, 8) * 0.045,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
