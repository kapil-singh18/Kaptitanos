import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import type {
  AchievementItem,
  EducationItem,
  ExperienceItem,
  SectionsConfig,
} from '../../lib/types';
import { usePrefersReducedMotion } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

interface TimelineSectionProps {
  sections: SectionsConfig;
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
}

export function TimelineSection({
  sections,
  experience,
  education,
  achievements,
}: TimelineSectionProps) {
  const expLineRef = useRef<HTMLDivElement>(null);
  const expWrapRef = useRef<HTMLDivElement>(null);
  const eduLineRef = useRef<HTMLDivElement>(null);
  const eduWrapRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (expLineRef.current && expWrapRef.current) {
        gsap.fromTo(
          expLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: expWrapRef.current,
              start: 'top 78%',
              end: 'bottom 60%',
              scrub: 0.4,
            },
          }
        );
      }

      if (eduLineRef.current && eduWrapRef.current) {
        gsap.fromTo(
          eduLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: eduWrapRef.current,
              start: 'top 82%',
              end: 'bottom 68%',
              scrub: 0.4,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [reduced, sections.experience.visible, sections.education.visible]);

  const showAny =
    sections.experience.visible ||
    sections.education.visible ||
    sections.achievements.visible;

  if (!showAny) return null;

  return (
    <section className="relative border-t border-[var(--border)] bg-[var(--bg)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-20">
        {/* Experience & Education paired on desktop when both visible */}
        {(sections.experience.visible || sections.education.visible) && (
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
            {/* Experience Timeline */}
            {sections.experience.visible && (
              <div
                className={
                  sections.education.visible
                    ? 'lg:col-span-7'
                    : 'lg:col-span-12 max-w-3xl'
                }
              >
                <SectionHeading
                  eyebrow={sections.experience.eyebrow}
                  heading={sections.experience.heading}
                />

                <div ref={expWrapRef} className="relative mt-8 pl-7">
                  {/* Track */}
                  <div
                    aria-hidden="true"
                    className="absolute top-1.5 bottom-2 left-[7px] w-[2px] bg-[var(--border)]"
                  />
                  {/* Scroll-drawn line */}
                  <div
                    ref={expLineRef}
                    aria-hidden="true"
                    className="no-theme-transition absolute top-1.5 bottom-2 left-[7px] w-[2px] origin-top bg-[var(--teal)]"
                    style={{ transform: reduced ? 'scaleY(1)' : 'scaleY(0)' }}
                  />

                  <div className="space-y-9">
                    {experience.map((item, idx) => (
                      <motion.article
                        key={item.id}
                        initial={reduced ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ delay: idx * 0.07, duration: 0.45 }}
                        className="no-theme-transition relative"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-7 top-1.5 h-3.5 w-3.5 border-2 border-[var(--teal)] bg-[var(--bg)]"
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-lg font-bold text-[var(--text)] lowercase">
                            {item.role}
                          </h3>
                          <span className="tabular-nums text-xs font-medium text-[var(--text-muted)] lowercase">
                            {item.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-[var(--teal)] lowercase">
                          {item.company} · {item.location}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.summary}
                        </p>
                        <ul className="mt-2.5 space-y-1.5">
                          {item.highlights.map((h, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-[var(--text)]/85"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 bg-[var(--orange)]"
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.article>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Education Timeline */}
            {sections.education.visible && (
              <div
                className={
                  sections.experience.visible
                    ? 'lg:col-span-5'
                    : 'lg:col-span-12 max-w-3xl'
                }
              >
                <SectionHeading
                  eyebrow={sections.education.eyebrow}
                  heading={sections.education.heading}
                />

                <div ref={eduWrapRef} className="relative mt-8 pl-7">
                  <div
                    aria-hidden="true"
                    className="absolute top-1.5 bottom-2 left-[7px] w-[2px] bg-[var(--border)]"
                  />
                  <div
                    ref={eduLineRef}
                    aria-hidden="true"
                    className="no-theme-transition absolute top-1.5 bottom-2 left-[7px] w-[2px] origin-top bg-[var(--orange)]"
                    style={{ transform: reduced ? 'scaleY(1)' : 'scaleY(0)' }}
                  />

                  <div className="space-y-8">
                    {education.map((item) => (
                      <motion.article
                        key={item.id}
                        initial={reduced ? false : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45 }}
                        className="no-theme-transition relative"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-7 top-1.5 h-3.5 w-3.5 border-2 border-[var(--orange)] bg-[var(--bg)]"
                        />
                        <span className="tabular-nums text-xs font-medium text-[var(--text-muted)] lowercase">
                          {item.period}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-bold text-[var(--text)] lowercase">
                          {item.degree}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[var(--orange)] lowercase">
                          {item.institution} · {item.location}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.summary}
                        </p>
                      </motion.article>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Achievements Cards */}
        {sections.achievements.visible && achievements.length > 0 && (
          <div className="pt-4">
            <SectionHeading
              eyebrow={sections.achievements.eyebrow}
              heading={sections.achievements.heading}
            />

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {achievements.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  className="no-theme-transition rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 hover:border-[var(--orange)]/45"
                >
                  <p className="tabular-nums font-pixel text-xs text-[var(--orange)] lowercase">
                    {item.year} · {item.issuer}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[var(--text)] lowercase">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
