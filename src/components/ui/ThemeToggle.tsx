import { motion } from 'framer-motion';
import { useId } from 'react';
import type { Theme } from '../../lib/types';
import { cn, usePrefersReducedMotion } from '../../lib/utils';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
  className?: string;
}

export function ThemeToggle({ theme, onToggle, className }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  const reduced = usePrefersReducedMotion();
  const maskId = useId();

  const spring = reduced
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 360, damping: 24 };

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'switch to light theme' : 'switch to dark theme'}
      title={isDark ? 'switch to light theme' : 'switch to dark theme'}
      className={cn(
        'relative inline-flex h-10 w-10 min-h-[40px] min-w-[40px] md:h-9 md:w-9 md:min-h-[36px] md:min-w-[36px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] hover:border-[var(--teal)] hover:text-[var(--teal)] cursor-pointer shrink-0',
        className
      )}
    >
      <motion.svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="no-theme-transition overflow-visible"
        initial={false}
        animate={{ rotate: isDark ? 40 : 0 }}
        transition={spring}
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width="24" height="24" fill="white" />
            <motion.circle
              cx="12"
              cy="4"
              r="9"
              fill="black"
              initial={false}
              animate={{
                cx: isDark ? 12 : 30,
                cy: isDark ? 4 : 0,
              }}
              transition={spring}
            />
          </mask>
        </defs>

        <motion.circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask={`url(#${maskId})`}
          initial={false}
          animate={{ r: isDark ? 8.5 : 5 }}
          transition={spring}
        />

        <motion.g
          stroke="currentColor"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, scale: isDark ? 0.5 : 1 }}
          style={{ transformOrigin: '12px 12px' }}
          transition={spring}
        >
          <line x1="12" y1="1.5" x2="12" y2="3.5" />
          <line x1="12" y1="20.5" x2="12" y2="22.5" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1.5" y1="12" x2="3.5" y2="12" />
          <line x1="20.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </motion.g>
      </motion.svg>
    </button>
  );
}
