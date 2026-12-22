import type { BrandItem } from '../../lib/types';
import { BrandMark } from '../ui/BrandMark';

interface BrandsMarqueeProps {
  brands: BrandItem[];
  label: string;
}

export function BrandsMarquee({ brands, label }: BrandsMarqueeProps) {
  const repeated = [...brands, ...brands, ...brands, ...brands];

  return (
    <section
      aria-label={label}
      className="relative border-y border-[var(--border)] bg-[var(--bg-elevated)]/60 py-7 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-4">
        <p className="text-center text-xs font-medium tracking-wide text-[var(--text-muted)] lowercase">
          {label}
        </p>
      </div>

      <div className="marquee-wrapper relative overflow-hidden">
        {/* Soft left/right fade edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
          style={{
            background:
              'linear-gradient(to right, var(--bg) 0%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
          style={{
            background:
              'linear-gradient(to left, var(--bg) 0%, transparent 100%)',
          }}
        />

        <div className="marquee-track items-center gap-10 sm:gap-14 pr-10 sm:pr-14">
          {repeated.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="inline-flex items-center gap-2.5 text-[var(--text-muted)] hover:text-[var(--text)] shrink-0 select-none"
            >
              <BrandMark mark={brand.mark} />
              <span className="font-display text-base sm:text-lg font-semibold tracking-tight lowercase whitespace-nowrap">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
