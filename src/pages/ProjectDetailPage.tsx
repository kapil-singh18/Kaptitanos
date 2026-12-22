import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LaptopMockup } from '../components/public/DeviceMockups';
import { CountUpMetric } from '../components/ui/CountUpMetric';
import {
  getAdjacentWorkProjects,
  getWorkProjectBySlug,
} from '../lib/contentService';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getWorkProjectBySlug(slug) : undefined;
  const adjacent = slug ? getAdjacentWorkProjects(slug) : { prev: null, next: null };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[75vh] max-w-4xl flex-col items-center justify-center px-5 pt-28 pb-20 text-center">
        <p className="font-pixel text-lg text-[var(--orange)]">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text)] lowercase">
          project not found.
        </h1>
        <p className="mt-2 text-[var(--text-muted)]">
          that case study might have moved or been renamed.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--teal)] px-5 text-sm font-semibold text-[var(--on-teal)] lowercase"
        >
          <ArrowLeft size={16} />
          back to home
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-5 pt-28 pb-24 sm:px-8 sm:pt-32">
      <Link
        to="/"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--teal)] lowercase"
      >
        <ArrowLeft size={16} />
        back to portfolio
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="no-theme-transition mt-6"
      >
        <p className="text-xs font-medium text-[var(--text-muted)] lowercase tabular-nums">
          {project.category} · {project.role} · {project.year}
        </p>

        <h1
          className="mt-2 font-display font-bold tracking-tight text-[var(--text)] lowercase"
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
            lineHeight: 1.05,
            textWrap: 'balance',
          }}
        >
          {project.name}
          <span className="text-[var(--orange)]">.</span>
        </h1>

        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.metrics.map((m) => (
            <CountUpMetric key={m.label} metric={m} compact />
          ))}

          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-[var(--on-teal)] lowercase hover:opacity-90 whitespace-nowrap"
          >
            visit live site
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Showcase Mockup Frame */}
        <div
          className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-10 lg:p-14"
          style={{ boxShadow: 'var(--card-shadow)' }}
        >
          <div className="mx-auto max-w-2xl">
            <LaptopMockup variant={project.mockupVariant} />
          </div>
        </div>

        {/* Story Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text)] lowercase">
              the challenge
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
              {project.challenge}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text)] lowercase">
              the outcome
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
              {project.outcome}
            </p>
          </div>
        </div>

        {/* Metadata & Stack */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-[var(--text-muted)] lowercase">
              client
            </p>
            <p className="mt-1 font-display text-base font-semibold text-[var(--text)] lowercase">
              {project.client}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[var(--text-muted)] lowercase">
              built with
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--text)] lowercase">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
          {adjacent.prev ? (
            <Link
              to={`/work/${adjacent.prev.slug}`}
              className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 hover:border-[var(--teal)]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] lowercase">
                <ArrowLeft size={13} />
                previous project
              </span>
              <p className="mt-1 font-display text-lg font-bold text-[var(--text)] lowercase group-hover:text-[var(--teal)]">
                {adjacent.prev.name}
              </p>
            </Link>
          ) : null}

          {adjacent.next ? (
            <Link
              to={`/work/${adjacent.next.slug}`}
              className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 text-left sm:text-right hover:border-[var(--teal)]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] lowercase">
                next project
                <ArrowRight size={13} />
              </span>
              <p className="mt-1 font-display text-lg font-bold text-[var(--text)] lowercase group-hover:text-[var(--teal)]">
                {adjacent.next.name}
              </p>
            </Link>
          ) : null}
        </div>
      </motion.div>
    </main>
  );
}
