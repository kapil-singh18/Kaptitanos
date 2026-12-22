import { motion } from 'framer-motion';
import type {
  Profile,
  SectionMeta,
  SkillCategory,
  Theme,
} from '../../lib/types';
import { usePrefersReducedMotion } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { PixelPortrait } from './PixelPortrait';

interface AboutSectionProps {
  meta: SectionMeta;
  profile: Profile;
  skills: SkillCategory[];
  theme: Theme;
}

export function AboutSection({
  meta,
  profile,
  skills,
  theme,
}: AboutSectionProps) {
  const reduced = usePrefersReducedMotion();

  if (!meta.visible) return null;

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border)] bg-[var(--bg-elevated)]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={meta.eyebrow} heading={meta.heading} />

        {/* Top split: Bio + Right Now + Pixel Portrait */}
        <div className="mt-10 sm:mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="no-theme-transition lg:col-span-7 space-y-5"
          >
            {profile.bio.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-lg leading-relaxed text-[var(--text)]/90 max-w-[62ch]"
              >
                {paragraph}
              </p>
            ))}

            {/* Right now bullet list */}
            <div className="pt-4">
              <h3 className="font-display text-lg font-bold text-[var(--text)] lowercase">
                right now<span className="text-[var(--orange)]">.</span>
              </h3>
              <ul className="mt-3 space-y-2.5">
                {profile.rightNow.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={reduced ? false : { opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: idx * 0.06, duration: 0.4 }}
                    className="no-theme-transition flex items-start gap-3 text-sm sm:text-base text-[var(--text-muted)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--orange)]"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Pixel Frame Portrait */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="no-theme-transition lg:col-span-5 flex justify-center lg:justify-end"
          >
            <PixelPortrait theme={theme} name={profile.fullName} />
          </motion.div>
        </div>

        {/* What I use chip groups */}
        <div className="mt-14 sm:mt-16 border-t border-[var(--border)] pt-12">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)] lowercase">
            what i use<span className="text-[var(--orange)]">.</span>
          </h3>

          <div className="mt-7 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((category, catIdx) => (
              <motion.div
                key={category.id}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: catIdx * 0.06, duration: 0.45 }}
                className="no-theme-transition"
              >
                <p className="font-pixel text-sm font-medium text-[var(--teal)] lowercase">
                  {category.name}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs sm:text-sm font-medium text-[var(--text)] hover:border-[var(--teal)]/60 lowercase"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
