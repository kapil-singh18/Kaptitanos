import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  className,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl',
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-2.5 font-pixel text-sm tracking-wide text-[var(--teal)] lowercase">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className="font-display font-bold tracking-tight text-[var(--text)] lowercase"
        style={{
          fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)',
          lineHeight: 1.08,
          textWrap: 'balance',
        }}
      >
        {heading}
      </h2>
      {subheading ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)] max-w-[60ch]">
          {subheading}
        </p>
      ) : null}
    </div>
  );
}
