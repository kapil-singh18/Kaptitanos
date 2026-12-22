export type Theme = 'dark' | 'light';

export type ProjectCategory = 'product' | 'editorial' | 'commerce' | 'platform';

export type MockupVariant =
  | 'tempo-app'
  | 'kiln-app'
  | 'banyan-studio'
  | 'monsoon-coffee'
  | 'kora-ledger'
  | 'trailnote'
  | 'paperfold'
  | 'veranda-stays';

export interface Profile {
  firstName: string;
  fullName: string;
  wordmark: string;
  heroDisplayTitle: string;
  heroHeadline: string;
  heroIntro: string;
  bubbleText: string;
  role: string;
  city: string;
  country: string;
  bio: string[];
  rightNow: string[];
  resumeSummary: string;
  resumeFilename: string;
}

export interface Contact {
  email: string;
  phone: {
    value: string;
    public: boolean;
  };
  bookingUrl: string;
  bookingLabel: string;
  availabilityNote: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: 'github' | 'linkedin' | 'twitter' | 'dribbble';
}

export interface MetricBadge {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export interface AppProject {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  role: string;
  url: string;
  ctaLabel: string;
  metrics: MetricBadge[];
  tags: string[];
  mockupVariant: 'tempo-app' | 'kiln-app';
  gradientToken: 'mock-1' | 'mock-2';
  highlights: string[];
  stack: string[];
}

export interface WorkProject {
  id: string;
  slug: string;
  name: string;
  type: string;
  category: ProjectCategory;
  role: string;
  year: string;
  client: string;
  url: string;
  summary: string;
  challenge: string;
  outcome: string;
  metrics: MetricBadge[];
  stack: string[];
  mockupVariant: Exclude<MockupVariant, 'tempo-app' | 'kiln-app'>;
  gradientToken: 'mock-1' | 'mock-2' | 'mock-3' | 'mock-4' | 'mock-5' | 'mock-6';
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  summary: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  detail: string;
}

export interface BrandItem {
  id: string;
  name: string;
  mark: 'diamond' | 'arch' | 'wave' | 'grid' | 'spark' | 'ring';
}

export interface SectionMeta {
  visible: boolean;
  eyebrow?: string;
  heading: string;
  subheading?: string;
}

export interface SectionsConfig {
  loader: { visible: boolean; label: string };
  brands: { visible: boolean; label: string };
  apps: SectionMeta;
  work: SectionMeta;
  about: SectionMeta;
  experience: SectionMeta;
  education: SectionMeta;
  achievements: SectionMeta;
  resume: SectionMeta;
  contact: SectionMeta;
}

export interface SiteSettings {
  headerCtaLabel: string;
  headerCtaUrl: string;
  navItems: { id: string; label: string; href: string }[];
  workCategories: { id: 'all' | ProjectCategory; label: string }[];
  footerNote: string;
  storageThemeKey: string;
  sessionLoaderKey: string;
}

export interface PortfolioData {
  profile: Profile;
  contact: Contact;
  socials: SocialLink[];
  apps: AppProject[];
  projects: WorkProject[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
  brands: BrandItem[];
  sections: SectionsConfig;
  settings: SiteSettings;
}

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
  website?: string; // honeypot
}

export interface ContactResult {
  ok: boolean;
  message: string;
}
