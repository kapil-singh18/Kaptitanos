import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type {
  ProjectCategory,
  SectionMeta,
  WorkProject,
} from '../../lib/types';
import { cn, usePrefersReducedMotion } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { LaptopMockup } from './DeviceMockups';

interface WorkGridProps {
  meta: SectionMeta;
  projects: WorkProject[];
  categories: { id: 'all' | ProjectCategory; label: string }[];
}

export function WorkGrid({ meta, projects, categories }: WorkGridProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>(
    'all'
  );
  const reduced = usePrefersReducedMotion();

  if (!meta.visible || projects.length === 0) return null;

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={meta.eyebrow}
            heading={meta.heading}
            subheading={meta.subheading}
          />

          {/* Interactive category filter chips with animated layout indicator */}
          <div
            role="tablist"
            aria-label="filter work by category"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 shrink-0"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    'relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 lowercase cursor-pointer',
                    active
                      ? 'text-[var(--on-teal)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={
                        reduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="no-theme-transition absolute inset-0 rounded-lg bg-[var(--teal)]"
                    />
                  ) : null}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-column laptop-mockup cards grid */}
        <motion.div
          layout={!reduced}
          className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="no-theme-transition group"
              >
                <Link
                  to={`/work/${project.slug}`}
                  data-cursor-label="view"
                  className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[var(--teal)]/50 cursor-pointer"
                  style={{ boxShadow: 'var(--card-shadow)' }}
                >
                  {/* Hover glow backdrop */}
                  <div className="relative rounded-xl bg-[var(--surface)]/80 px-5 pt-6 pb-4 sm:px-7 sm:pt-7 sm:pb-5 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 0%, var(--teal-glow), transparent 70%)',
                      }}
                    />
                    <div className="relative transition-transform duration-300 group-hover:scale-[1.02]">
                      <LaptopMockup variant={project.mockupVariant} compact />
                    </div>
                  </div>

                  {/* Card Footer Metadata */}
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text)] lowercase group-hover:text-[var(--teal)]">
                        {project.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-[var(--text-muted)] lowercase">
                        {project.type}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[var(--text-muted)]/90 lowercase tabular-nums">
                        {project.role} · {project.year}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] group-hover:border-[var(--teal)] group-hover:text-[var(--teal)]"
                    >
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
