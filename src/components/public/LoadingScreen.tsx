import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../lib/utils';

interface LoadingScreenProps {
  label: string;
  sessionKey: string;
  enabled: boolean;
}

export function LoadingScreen({ label, sessionKey, enabled }: LoadingScreenProps) {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (!enabled) return false;
    try {
      return window.sessionStorage.getItem(sessionKey) !== '1';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (reduced) {
      setProgress(100);
      try {
        window.sessionStorage.setItem(sessionKey, '1');
      } catch {
        // ignore
      }
      setVisible(false);
      return;
    }

    const totalMs = 1450;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / totalMs) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = window.requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage.setItem(sessionKey, '1');
        } catch {
          // ignore
        }
        window.setTimeout(() => setVisible(false), 180);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [visible, reduced, sessionKey]);

  const segments = 12;
  const filled = Math.round((progress / 100) * segments);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={label}
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="no-theme-transition fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] px-6"
        >
          {/* Minimal pixel horizon mark */}
          <div className="mb-6 flex items-end gap-1" aria-hidden="true">
            <span className="h-3 w-3 bg-[var(--teal)]/45" />
            <span className="h-5 w-3 bg-[var(--teal)]/75" />
            <span className="h-7 w-3 bg-[var(--teal)]" />
            <span className="h-4 w-3 bg-[var(--orange)]" />
            <span className="h-6 w-3 bg-[var(--teal)]/85" />
            <span className="h-3 w-3 bg-[var(--teal)]/45" />
          </div>

          <p className="font-pixel text-2xl sm:text-3xl font-medium tracking-wide text-[var(--text)] lowercase">
            {label}
            <span className="text-[var(--orange)]">.</span>
          </p>

          {/* Stepped pixel progress bar */}
          <div className="mt-5 flex items-center gap-1 border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1.5">
            {Array.from({ length: segments }).map((_, idx) => (
              <div
                key={idx}
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-colors duration-100"
                style={{
                  backgroundColor:
                    idx < filled
                      ? idx === filled - 1
                        ? 'var(--orange)'
                        : 'var(--teal)'
                      : 'var(--surface)',
                }}
              />
            ))}
          </div>

          <p className="mt-3 font-pixel tabular-nums text-sm text-[var(--text-muted)]">
            {progress}%
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
