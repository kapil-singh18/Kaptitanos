import { motion } from 'framer-motion';
import { ArrowDown, Calendar } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Contact, Profile, Theme } from '../../lib/types';
import { useIsFinePointer, usePrefersReducedMotion } from '../../lib/utils';
import { MagneticButton } from '../ui/MagneticButton';
import { PixelValleyScene } from './PixelValleyScene';

interface HeroSectionProps {
  profile: Profile;
  contact: Contact;
  theme: Theme;
  onScrollToSection: (sectionId: string) => void;
}

export function HeroSection({
  profile,
  contact,
  theme,
  onScrollToSection,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isFine = useIsFinePointer();
  const reduced = usePrefersReducedMotion();

  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    if (reduced) return;

    const handleScroll = () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        setScrollOffset(window.scrollY);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isFine || reduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x, y });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden pt-20 pb-20 sm:pb-28"
    >
      {/* Layered SVG pixel-art valley background */}
      <PixelValleyScene
        theme={theme}
        parallaxX={parallax.x}
        parallaxY={parallax.y}
        scrollOffset={scrollOffset}
      />

      {/* Soft centered scrim ensuring crisp AA legibility in both day & night scenes */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--hero-scrim)' }}
        aria-hidden="true"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center sm:px-8 -mt-8 sm:-mt-14">
        {/* Bobbing pixel speech bubble */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="anim-bob no-theme-transition relative mb-5 inline-flex items-center border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-1.5 shadow-sm"
        >
          <span className="font-pixel text-sm sm:text-base font-medium text-[var(--text)] lowercase">
            {profile.bubbleText}
          </span>
          {/* Speech bubble pixel tail */}
          <span
            aria-hidden="true"
            className="absolute -bottom-[9px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[var(--border-strong)] bg-[var(--bg-elevated)]"
          />
        </motion.div>

        {/* Giant pixel lettering name */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="no-theme-transition font-pixel font-bold tracking-tight text-[var(--text)] lowercase select-none"
          style={{
            fontSize: 'clamp(3.2rem, 11vw, 7.6rem)',
            lineHeight: 0.92,
            textShadow:
              theme === 'dark'
                ? '0 6px 28px rgba(45, 212, 191, 0.16)'
                : '0 4px 18px rgba(14, 27, 29, 0.08)',
          }}
        >
          {profile.heroDisplayTitle}
          <span className="text-[var(--orange)]">.</span>
        </motion.div>

        {/* Primary H1 */}
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="no-theme-transition mt-4 font-display font-bold tracking-tight text-[var(--text)] lowercase"
          style={{
            fontSize: 'clamp(1.6rem, 3.2vw, 2.35rem)',
            lineHeight: 1.15,
            textWrap: 'balance',
          }}
        >
          {profile.heroHeadline}
        </motion.h1>

        {/* One-line intro */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="no-theme-transition mt-3 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text)]/85 lowercase"
        >
          {profile.heroIntro}
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="no-theme-transition mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MagneticButton>
            <button
              type="button"
              onClick={() => onScrollToSection('work')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--teal)] px-6 py-2.5 text-sm sm:text-base font-semibold text-[var(--on-teal)] lowercase shadow-md hover:opacity-92 cursor-pointer whitespace-nowrap"
            >
              see my work
              <ArrowDown size={16} />
            </button>
          </MagneticButton>

          <MagneticButton>
            <button
              type="button"
              onClick={() => onScrollToSection('contact')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 px-6 py-2.5 text-sm sm:text-base font-semibold text-[var(--text)] lowercase hover:border-[var(--orange)] hover:text-[var(--orange)] cursor-pointer whitespace-nowrap backdrop-blur-sm"
            >
              <Calendar size={16} />
              {contact.bookingLabel}
            </button>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
