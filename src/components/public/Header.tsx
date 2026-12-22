import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { SiteSettings, Theme } from '../../lib/types';
import { cn } from '../../lib/utils';
import { MagneticButton } from '../ui/MagneticButton';
import { ThemeToggle } from '../ui/ThemeToggle';

interface HeaderProps {
  wordmark: string;
  settings: SiteSettings;
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: string;
  onScrollToSection: (sectionId: string) => void;
}

export function Header({
  wordmark,
  settings,
  theme,
  onToggleTheme,
  activeSection,
  onScrollToSection,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      if (location.pathname !== '/') {
        navigate('/');
        window.setTimeout(() => onScrollToSection(targetId), 120);
      } else {
        onScrollToSection(targetId);
      }
    } else {
      navigate(href);
    }
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onScrollToSection('top');
    }
  };

  const isExternalCta = settings.headerCtaUrl.startsWith('http');

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md',
          scrolled
            ? 'bg-[var(--header-bg)] border-[var(--border)]'
            : 'bg-transparent border-transparent'
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          {/* Zone 1: Wordmark */}
          <a
            href="#top"
            onClick={handleBrandClick}
            className="font-display text-xl font-bold tracking-tight text-[var(--text)] whitespace-nowrap shrink-0 lowercase"
          >
            {wordmark}
            <span className="text-[var(--orange)]">.</span>
          </a>

          {/* Zone 2: Primary nav */}
          <nav
            aria-label="primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {settings.navItems.map((item) => {
              const isActive =
                location.pathname === '/' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    'relative py-1 text-sm font-medium whitespace-nowrap shrink-0 lowercase cursor-pointer',
                    isActive
                      ? 'text-[var(--teal)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="no-theme-transition absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[var(--teal)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Theme toggle & CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <MagneticButton>
              {isExternalCta ? (
                <a
                  href={settings.headerCtaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-[var(--teal)] px-4 text-sm font-semibold text-[var(--on-teal)] whitespace-nowrap shrink-0 lowercase hover:opacity-90"
                >
                  {settings.headerCtaLabel}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNavClick(settings.headerCtaUrl)}
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-[var(--teal)] px-4 text-sm font-semibold text-[var(--on-teal)] whitespace-nowrap shrink-0 lowercase hover:opacity-90 cursor-pointer"
                >
                  {settings.headerCtaLabel}
                </button>
              )}
            </MagneticButton>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'close menu' : 'open menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] cursor-pointer"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile animated menu */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="no-theme-transition fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg)] px-6 pt-24 pb-10 md:hidden"
          >
            <nav aria-label="mobile navigation" className="flex flex-col gap-3">
              {settings.navItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05 }}
                  onClick={() => handleNavClick(item.href)}
                  className="no-theme-transition min-h-[52px] border-b border-[var(--border)] py-3 text-left font-display text-3xl font-bold tracking-tight text-[var(--text)] lowercase hover:text-[var(--teal)]"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="space-y-4">
              {isExternalCta ? (
                <a
                  href={settings.headerCtaUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[var(--teal)] px-6 text-base font-semibold text-[var(--on-teal)] lowercase"
                >
                  {settings.headerCtaLabel}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNavClick(settings.headerCtaUrl)}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[var(--teal)] px-6 text-base font-semibold text-[var(--on-teal)] lowercase"
                >
                  {settings.headerCtaLabel}
                </button>
              )}
              <p className="text-center font-pixel text-xs text-[var(--text-muted)]">
                {wordmark}
                <span className="text-[var(--orange)]">.</span> — navigation
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
