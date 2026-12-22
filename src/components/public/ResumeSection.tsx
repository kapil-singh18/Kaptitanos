import { Check, Download } from 'lucide-react';
import { useState } from 'react';
import { downloadResume } from '../../lib/contentService';
import type { PortfolioData } from '../../lib/types';
import { MagneticButton } from '../ui/MagneticButton';

interface ResumeSectionProps {
  data: PortfolioData;
}

export function ResumeSection({ data }: ResumeSectionProps) {
  const { resume } = data.sections;
  const [downloaded, setDownloaded] = useState(false);

  if (!resume.visible) return null;

  const handleDownload = () => {
    downloadResume(data);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/45 py-14 sm:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text)] lowercase">
            {resume.heading}
          </h2>
          {resume.subheading ? (
            <p className="mt-1.5 text-sm sm:text-base text-[var(--text-muted)] max-w-xl">
              {resume.subheading}
            </p>
          ) : null}
        </div>

        <MagneticButton>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--teal)] bg-[var(--teal-soft)] px-6 py-2.5 text-sm font-semibold text-[var(--teal)] lowercase hover:bg-[var(--teal)] hover:text-[var(--on-teal)] cursor-pointer whitespace-nowrap shrink-0"
          >
            {downloaded ? <Check size={16} /> : <Download size={16} />}
            {downloaded ? 'resume downloaded!' : 'download resume'}
          </button>
        </MagneticButton>
      </div>
    </section>
  );
}
