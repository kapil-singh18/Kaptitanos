import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CustomCursor } from './components/public/CustomCursor';
import { Footer } from './components/public/Footer';
import { Header } from './components/public/Header';
import { LoadingScreen } from './components/public/LoadingScreen';
import { getPortfolioDataSync } from './lib/contentService';
import { applyTheme, getInitialTheme } from './lib/theme';
import type { Theme } from './lib/types';
import { usePrefersReducedMotion } from './lib/utils';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const data = getPortfolioDataSync();
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());
  const [activeSection, setActiveSection] = useState<string>('work');
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Lenis smooth scroll integrated with GSAP ScrollTrigger
  useEffect(() => {
    if (reduced) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // Active section scroll spy
  useEffect(() => {
    const ids = data.settings.navItems.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [data.settings.navItems]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleScrollToSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'top') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 0.9 });
        } else {
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        }
        return;
      }

      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -64, duration: 0.9 });
      } else {
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    },
    [reduced]
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <LoadingScreen
        enabled={data.sections.loader.visible}
        label={data.sections.loader.label}
        sessionKey={data.settings.sessionLoaderKey}
      />

      <CustomCursor />

      <Header
        wordmark={data.profile.wordmark}
        settings={data.settings}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        onScrollToSection={handleScrollToSection}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              data={data}
              theme={theme}
              onScrollToSection={handleScrollToSection}
            />
          }
        />
        <Route path="/work/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer
        wordmark={data.profile.wordmark}
        footerNote={data.settings.footerNote}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onBackToTop={() => handleScrollToSection('top')}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
