import { ArrowUp } from 'lucide-react';
import type { Theme } from '../../lib/types';
import { ThemeToggle } from '../ui/ThemeToggle';

interface FooterProps {
  footerNote: string;
  wordmark: string;
  theme: Theme;
  onToggleTheme: () => void;
  onBackToTop: () => void;
}

export function Footer({
  footerNote,
  wordmark,
  theme,
  onToggleTheme,
  onBackToTop,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <p className="text-sm text-[var(--text-muted)] lowercase tabular-nums">
          <span className="font-display font-bold text-[var(--text)]">
            {wordmark}
            <span className="text-[var(--orange)]">.</span>
          </span>
          {' · '}
          {footerNote} · {year}
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--text)] lowercase hover:border-[var(--teal)] hover:text-[var(--teal)] cursor-pointer whitespace-nowrap"
          >
            <ArrowUp size={14} />
            back to top
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </footer>
  );
}
