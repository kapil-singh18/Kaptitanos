import type { PortfolioData, Theme } from '../lib/types';
import { AboutSection } from '../components/public/AboutSection';
import { AppsShowcase } from '../components/public/AppsShowcase';
import { BrandsMarquee } from '../components/public/BrandsMarquee';
import { ContactSection } from '../components/public/ContactSection';
import { HeroSection } from '../components/public/HeroSection';
import { ResumeSection } from '../components/public/ResumeSection';
import { TimelineSection } from '../components/public/TimelineSection';
import { WorkGrid } from '../components/public/WorkGrid';

interface HomePageProps {
  data: PortfolioData;
  theme: Theme;
  onScrollToSection: (sectionId: string) => void;
}

export function HomePage({ data, theme, onScrollToSection }: HomePageProps) {
  return (
    <main>
      <HeroSection
        profile={data.profile}
        contact={data.contact}
        theme={theme}
        onScrollToSection={onScrollToSection}
      />

      {data.sections.brands.visible ? (
        <BrandsMarquee brands={data.brands} label={data.sections.brands.label} />
      ) : null}

      <AppsShowcase meta={data.sections.apps} apps={data.apps} />

      <WorkGrid
        meta={data.sections.work}
        projects={data.projects}
        categories={data.settings.workCategories}
      />

      <AboutSection
        meta={data.sections.about}
        profile={data.profile}
        skills={data.skills}
        theme={theme}
      />

      <TimelineSection
        sections={data.sections}
        experience={data.experience}
        education={data.education}
        achievements={data.achievements}
      />

      <ResumeSection data={data} />

      <ContactSection
        meta={data.sections.contact}
        contact={data.contact}
        socials={data.socials}
        theme={theme}
      />
    </main>
  );
}
