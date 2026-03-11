import type { ReactElement } from 'react';
import { motion } from 'framer-motion';

interface SubjectIconProps {
  type: string;
  size?: number;
  className?: string;
}

export function SubjectIcon({ type, size = 64, className = '' }: SubjectIconProps) {
  const icons: Record<string, ReactElement> = {
    algebra: (
      <svg viewBox="0 0 64 64" fill="none" className={className}>
        {/* Matrix/grid pattern */}
        <rect x="12" y="12" width="40" height="40" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
        <line x1="24" y1="12" x2="24" y2="52" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <line x1="40" y1="12" x2="40" y2="52" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <line x1="12" y1="24" x2="52" y2="24" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <line x1="12" y1="40" x2="52" y2="40" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        {/* Variables */}
        <text x="18" y="22" fill="currentColor" fontSize="8" fontFamily="serif" opacity="0.8">x</text>
        <text x="34" y="22" fill="currentColor" fontSize="8" fontFamily="serif" opacity="0.8">y</text>
        <text x="18" y="36" fill="currentColor" fontSize="8" fontFamily="serif" opacity="0.8">z</text>
        <text x="34" y="36" fill="currentColor" fontSize="8" fontFamily="serif" opacity="0.8">w</text>
        {/* Sigma symbol */}
        <text x="26" y="48" fill="currentColor" fontSize="10" fontFamily="serif" fontWeight="bold">Σ</text>
      </svg>
    ),
    calculus: (
      <svg viewBox="0 0 64 64" fill="none" className={className}>
        {/* Coordinate system */}
        <line x1="8" y1="56" x2="56" y2="56" stroke="currentColor" strokeWidth="2" />
        <line x1="8" y1="56" x2="8" y2="8" stroke="currentColor" strokeWidth="2" />
        {/* Function curve */}
        <path
          d="M8 48 Q 20 48, 24 32 T 40 24 T 56 16"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* dx notation */}
        <text x="38" y="52" fill="currentColor" fontSize="10" fontFamily="serif" opacity="0.8">dx</text>
        {/* Integral symbol */}
        <text x="48" y="36" fill="currentColor" fontSize="14" fontFamily="serif" fontWeight="bold" opacity="0.6">∫</text>
      </svg>
    ),
    statistics: (
      <svg viewBox="0 0 64 64" fill="none" className={className}>
        {/* Bell curve */}
        <path
          d="M8 48 Q 20 48, 24 32 Q 28 16, 32 16 Q 36 16, 40 32 Q 44 48, 56 48"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Bars */}
        <rect x="12" y="44" width="6" height="8" fill="currentColor" opacity="0.4" rx="1" />
        <rect x="22" y="36" width="6" height="16" fill="currentColor" opacity="0.6" rx="1" />
        <rect x="36" y="36" width="6" height="16" fill="currentColor" opacity="0.6" rx="1" />
        <rect x="46" y="44" width="6" height="8" fill="currentColor" opacity="0.4" rx="1" />
        {/* Mu symbol */}
        <text x="28" y="14" fill="currentColor" fontSize="10" fontFamily="serif" fontWeight="bold">μ</text>
      </svg>
    ),
    physics: (
      <svg viewBox="0 0 64 64" fill="none" className={className}>
        {/* Atom orbits */}
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="10"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          transform="rotate(60 32 32)"
          opacity="0.5"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="10"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          transform="rotate(-60 32 32)"
          opacity="0.5"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="10"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />
        {/* Nucleus */}
        <circle cx="32" cy="32" r="6" fill="currentColor" />
        {/* Electron */}
        <circle cx="48" cy="24" r="3" fill="currentColor" opacity="0.8" />
        {/* Formula */}
        <text x="8" y="58" fill="currentColor" fontSize="8" fontFamily="serif" opacity="0.7">F=ma</text>
      </svg>
    ),
    chemistry: (
      <svg viewBox="0 0 64 64" fill="none" className={className}>
        {/* Flask */}
        <path
          d="M24 8 L24 28 L12 52 Q 12 56, 16 56 L48 56 Q 52 56, 52 52 L40 28 L40 8"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Liquid */}
        <path
          d="M14 50 L50 50 Q 50 46, 46 44 L18 44 Q 14 46, 14 50"
          fill="currentColor"
          opacity="0.3"
        />
        {/* Bubbles */}
        <circle cx="28" cy="38" r="2" fill="currentColor" opacity="0.6" />
        <circle cx="36" cy="34" r="1.5" fill="currentColor" opacity="0.5" />
        <circle cx="32" cy="42" r="1" fill="currentColor" opacity="0.4" />
        {/* Benzene ring */}
        <polygon
          points="52,16 56,20 56,26 52,30 46,30 42,26 42,20 46,16"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
      </svg>
    ),
    code: (
      <svg viewBox="0 0 64 64" fill="none" className={className}>
        {/* Brackets */}
        <path
          d="M20 16 L12 32 L20 48"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M44 16 L52 32 L44 48"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Slash */}
        <line
          x1="28"
          y1="44"
          x2="36"
          y2="20"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Binary dots */}
        <circle cx="30" cy="52" r="2" fill="currentColor" opacity="0.5" />
        <circle cx="36" cy="52" r="2" fill="currentColor" opacity="0.7" />
        <circle cx="42" cy="52" r="2" fill="currentColor" opacity="0.5" />
      </svg>
    ),
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="text-primary/80"
      style={{ width: size, height: size }}
    >
      {icons[type] || icons.algebra}
    </motion.div>
  );
}
