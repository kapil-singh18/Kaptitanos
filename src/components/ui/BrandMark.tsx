import type { BrandItem } from '../../lib/types';

interface BrandMarkProps {
  mark: BrandItem['mark'];
}

export function BrandMark({ mark }: BrandMarkProps) {
  switch (mark) {
    case 'diamond':
      return (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 2L18 10L10 18L2 10L10 2Z" stroke="currentColor" strokeWidth="1.8" />
          <rect x="8" y="8" width="4" height="4" fill="currentColor" />
        </svg>
      );
    case 'wave':
      return (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M2 12C4.5 7 7.5 7 10 12C12.5 17 15.5 17 18 12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="10" cy="5" r="2" fill="currentColor" />
        </svg>
      );
    case 'arch':
      return (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M4 17V10C4 6.686 6.686 4 10 4C13.314 4 16 6.686 16 10V17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line x1="2" y1="17" x2="18" y2="17" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'spark':
      return (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 2V18M2 10H18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
        </svg>
      );
    case 'grid':
      return (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="6" height="6" fill="currentColor" />
          <rect x="11" y="3" width="6" height="6" stroke="currentColor" strokeWidth="1.6" />
          <rect x="3" y="11" width="6" height="6" stroke="currentColor" strokeWidth="1.6" />
          <rect x="11" y="11" width="6" height="6" fill="currentColor" opacity="0.7" />
        </svg>
      );
    case 'ring':
      return (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="10" cy="10" r="2.5" fill="currentColor" />
        </svg>
      );
  }
}
