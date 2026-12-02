import React, { useEffect, useMemo, useState } from 'react';

interface MajorPixelRevealProps {
  revealKey: string;
  cardIndex?: number;
  className?: string;
  children: React.ReactNode;
}

const COLS = 8;
const ROWS = 5;
const TOTAL_CELLS = COLS * ROWS;

function isReducedMotionPreferred(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Pixel-Matrix Dissolve Reveal (inspired by NEXORA blueprint pixel reveal).
 * Renders a temporary GPU-composited grid overlay of glowing square cells that
 * stagger-dissolve away to reveal the underlying major recommendation card.
 * Automatically removes itself from the DOM once finished so cards remain lightweight.
 */
export const MajorPixelReveal: React.FC<MajorPixelRevealProps> = ({
  revealKey,
  cardIndex = 0,
  className = '',
  children,
}) => {
  const [isAnimating, setIsAnimating] = useState<boolean>(() => !isReducedMotionPreferred());

  useEffect(() => {
    if (isReducedMotionPreferred()) {
      setIsAnimating(false);
      return;
    }
    setIsAnimating(true);
    const cardStaggerMs = Math.min(cardIndex, 8) * 35;
    const totalMs = 580 + cardStaggerMs;
    const timer = window.setTimeout(() => {
      setIsAnimating(false);
    }, totalMs);
    return () => window.clearTimeout(timer);
  }, [revealKey, cardIndex]);

  const cells = useMemo(() => {
    const baseDelay = Math.min(cardIndex, 8) * 35;
    return Array.from({ length: TOTAL_CELLS }, (_, idx) => {
      const col = idx % COLS;
      const row = Math.floor(idx / COLS);
      // Deterministic pseudo-random offset + diagonal sweep so pixels shimmer naturally
      const hash = ((idx * 37 + row * 17 + col * 53 + cardIndex * 19) % 11) / 11;
      const diagonalDelay = (col * 16 + row * 22);
      const delayMs = Math.round(baseDelay + diagonalDelay * 0.65 + hash * 120);
      const tone = idx % 5 === 0 ? 'accent' : idx % 3 === 0 ? 'mid' : 'base';
      return { idx, delayMs, tone };
    });
  }, [cardIndex, revealKey]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
      {isAnimating && (
        <div
          aria-hidden="true"
          className="nx-pixel-reveal-grid pointer-events-none absolute inset-0 z-20 grid grid-cols-8 grid-rows-5"
        >
          {cells.map((cell) => (
            <span
              key={cell.idx}
              className={`nx-pixel-cell nx-pixel-cell--${cell.tone}`}
              style={{ animationDelay: `${cell.delayMs}ms` }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
