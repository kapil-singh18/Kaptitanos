import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import type { AppProject, SectionMeta } from '../../lib/types';
import { cn, useIsFinePointer, usePrefersReducedMotion } from '../../lib/utils';
import { CountUpMetric } from '../ui/CountUpMetric';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeading } from '../ui/SectionHeading';
import { LaptopMockup, PhoneMockup } from './DeviceMockups';

interface AppsShowcaseProps {
  meta: SectionMeta;
  apps: AppProject[];
}

function AppRow({ app, reverse }: { app: AppProject; reverse: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isFine = useIsFinePointer();
  const reduced = usePrefersReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 22,
  });

  const canTilt = isFine && !reduced;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Visual Mockup Stage with clip-path reveal + tilt hover */}
      <motion.div
        initial={
          reduced
            ? false
            : { clipPath: 'inset(8% 0% 8% 0% round 16px)', opacity: 0.35 }
        }
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'no-theme-transition lg:col-span-7',
          reverse ? 'lg:order-2' : 'lg:order-1'
        )}
        style={{ perspective: 1100 }}
      >
        <motion.a
          href={app.url}
          target="_blank"
          rel="noreferrer"
          data-cursor-label="visit"
          aria-label={`visit ${app.title}`}
          className="block rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-9 lg:p-10 hover:border-[var(--teal)]/45 cursor-pointer"
          style={{
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={
              canTilt
                ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
                : undefined
            }
            className="no-theme-transition relative pt-2 pb-4 sm:pb-6"
          >
            <div className="pr-8 sm:pr-16">
              <LaptopMockup variant={app.mockupVariant} />
            </div>
            {/* Overlapping Phone mockup */}
            <div
              className="hidden sm:block absolute -bottom-2 right-0 w-[132px] lg:w-[146px]"
              style={canTilt ? { transform: 'translateZ(26px)' } : undefined}
            >
              <PhoneMockup variant={app.mockupVariant} />
            </div>
          </motion.div>
        </motion.a>
      </motion.div>

      {/* Editorial Copy & Metrics */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'no-theme-transition lg:col-span-5',
          reverse ? 'lg:order-1' : 'lg:order-2'
        )}
      >
        <p className="text-xs font-medium text-[var(--text-muted)] lowercase">
          {app.role} · {app.year}
        </p>

        <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] lowercase">
          {app.title}
          <span className="text-[var(--orange)]">.</span>
        </h3>

        <p className="mt-2 font-display text-base sm:text-lg font-medium text-[var(--teal)] lowercase">
          {app.tagline}
        </p>

        <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
          {app.description}
        </p>

        {/* Orange metric badges counting up on scroll */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {app.metrics.map((metric) => (
            <CountUpMetric key={metric.label} metric={metric} />
          ))}
        </div>

        {/* Quiet unboxed tags with separators */}
        <p className="mt-5 text-xs font-medium text-[var(--text-muted)] lowercase">
          {app.tags.join(' · ')}
        </p>

        {/* Link Button */}
        <div className="mt-6">
          <MagneticButton cursorLabel="visit">
            <a
              href={app.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-[var(--on-teal)] lowercase hover:opacity-90 whitespace-nowrap"
            >
              {app.ctaLabel}
              <ArrowUpRight size={16} />
            </a>
          </MagneticButton>
        </div>
      </motion.div>
    </article>
  );
}

export function AppsShowcase({ meta, apps }: AppsShowcaseProps) {
  if (!meta.visible || apps.length === 0) return null;

  return (
    <section
      id="apps"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading
        eyebrow={meta.eyebrow}
        heading={meta.heading}
        subheading={meta.subheading}
      />

      <div className="mt-12 sm:mt-16 space-y-20 sm:space-y-28">
        {apps.map((app, index) => (
          <AppRow key={app.id} app={app} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
