import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { MetricBadge } from '../../lib/types';
import { usePrefersReducedMotion } from '../../lib/utils';

interface CountUpMetricProps {
  metric: MetricBadge;
  compact?: boolean;
}

function formatMetric(value: number, decimals = 0): string {
  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return Math.round(value).toLocaleString('en-US');
}

export function CountUpMetric({ metric, compact = false }: CountUpMetricProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    reduced ? metric.value : 0
  );

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplayValue(metric.value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Cubic ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(metric.value * eased);
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(metric.value);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, metric.value, reduced]);

  return (
    <div
      ref={ref}
      className={
        compact
          ? 'inline-flex flex-col rounded-lg border border-[var(--orange)]/30 bg-[var(--orange-soft)] px-3 py-2'
          : 'inline-flex flex-col rounded-lg border border-[var(--orange)]/35 bg-[var(--orange-soft)] px-3.5 py-2.5'
      }
    >
      <span
        className={
          compact
            ? 'font-display tabular-nums text-lg font-bold leading-none text-[var(--orange)]'
            : 'font-display tabular-nums text-xl sm:text-2xl font-bold leading-none text-[var(--orange)]'
        }
      >
        {metric.prefix ?? ''}
        {formatMetric(displayValue, metric.decimals)}
        {metric.suffix ?? ''}
      </span>
      <span className="mt-1 text-[11px] font-medium leading-tight text-[var(--text-muted)] lowercase">
        {metric.label}
      </span>
    </div>
  );
}
