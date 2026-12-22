import { PortfolioData } from './types';

export const SEED_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    firstName: 'kapil',
    fullName: 'kapil songare',
    wordmark: 'kaptitanos',
    heroDisplayTitle: 'kaptitanos',
    heroHeadline: "hey, i'm kapil.",
    heroIntro:
      'full-stack developer crafting fast web apps, playful interfaces, and reliable products from pune.',
    bubbleText: "hi! i'm kapil",
    role: 'full-stack developer',
    city: 'pune',
    country: 'india',
    bio: [
      'i build web software that feels quick under your thumb and calm in your head. over the last six years, i have helped founders, small teams, and product studios go from rough whiteboard sketches to resilient full-stack apps.',
      'my sweet spot sits right between thoughtful ui engineering and dependable backend architecture — typescript end to end, sharp motion choreography, clean apis, and zero bloated handoffs.',
    ],
    rightNow: [
      'shipping tempo — a lightweight focus timer and sprint log for indie teams',
      'running kiln, a tiny bookmark and snippet engine built on postgres and edge workers',
      'exploring crisp pixel-art ui accents, shaders, and fast local-first sync',
      'taking on 2 select freelance product builds for q1 2027',
    ],
    resumeSummary:
      'full-stack developer with 6+ years designing and shipping react, typescript, node.js, and postgres products end to end.',
    resumeFilename: 'kapil-songare-resume.html',
  },

  contact: {
    email: 'hello@kaptitanos.dev',
    phone: {
      value: '+91 98200 41200',
      public: false,
    },
    bookingUrl: 'https://cal.com/kaptitanos/intro',
    bookingLabel: 'book a call',
    availabilityNote: 'usually replies within a day from ist (utc+5:30).',
  },

  socials: [
    {
      id: 'github',
      label: 'github',
      handle: '@kaptitanos',
      url: 'https://github.com/kaptitanos',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'linkedin',
      handle: 'in/kapilsongare',
      url: 'https://linkedin.com/in/kapilsongare',
      icon: 'linkedin',
    },
    {
      id: 'twitter',
      label: 'x / twitter',
      handle: '@kaptitanos',
      url: 'https://x.com/kaptitanos',
      icon: 'twitter',
    },
    {
      id: 'dribbble',
      label: 'dribbble',
      handle: 'kaptitanos',
      url: 'https://dribbble.com/kaptitanos',
      icon: 'dribbble',
    },
  ],

  brands: [
    { id: 'b1', name: 'kora labs', mark: 'diamond' },
    { id: 'b2', name: 'monsoon roasters', mark: 'wave' },
    { id: 'b3', name: 'banyan press', mark: 'arch' },
    { id: 'b4', name: 'trailnote', mark: 'spark' },
    { id: 'b5', name: 'veranda stays', mark: 'grid' },
    { id: 'b6', name: 'northfield co', mark: 'ring' },
  ],

  apps: [
    {
      id: 'app-tempo',
      slug: 'tempo-focus',
      title: 'tempo',
      tagline: 'calm focus sessions and weekly shipping logs.',
      description:
        'a keyboard-first time block and sprint journal i built for my own client work. it pairs zero-distraction countdown rooms with automatic daily recaps so solo devs and tiny studios always know where the week went.',
      year: '2025',
      role: 'creator · full-stack & ui',
      url: 'https://tempo.kaptitanos.dev',
      ctaLabel: 'visit tempo',
      metrics: [
        { label: 'monthly makers', value: 14800, suffix: '+' },
        { label: 'sessions logged', value: 420, suffix: 'k' },
        { label: 'uptime this year', value: 99.9, suffix: '%', decimals: 1 },
      ],
      tags: ['react', 'typescript', 'node.js', 'postgres'],
      mockupVariant: 'tempo-app',
      gradientToken: 'mock-1',
      highlights: [
        'local-first session timer that survives offline flights and reconnects cleanly.',
        'automatic end-of-week markdown recap ready to paste into slack or client updates.',
        'custom ambient sound cues with sub-second load time and zero third-party trackers.',
      ],
      stack: ['react 19', 'typescript', 'tailwind css', 'node.js', 'postgresql', 'drizzle orm'],
    },
    {
      id: 'app-kiln',
      slug: 'kiln-notes',
      title: 'kiln',
      tagline: 'fast visual bookmarks & code snippet shelves.',
      description:
        'i got tired of losing design references and clever sql snippets across five apps. kiln snapshots pages, extracts clean typography previews, and makes everything fuzzy-searchable in under 40 milliseconds.',
      year: '2024',
      role: 'creator · design & engineering',
      url: 'https://kiln.kaptitanos.dev',
      ctaLabel: 'visit kiln',
      metrics: [
        { label: 'saved items', value: 86, suffix: 'k+' },
        { label: 'search speed', value: 38, suffix: 'ms' },
        { label: 'paying teams', value: 310, suffix: '+' },
      ],
      tags: ['next.js', 'edge workers', 'sqlite', 'full-text search'],
      mockupVariant: 'kiln-app',
      gradientToken: 'mock-2',
      highlights: [
        'one-shortcut browser capture that stores clean snapshots and metadata automatically.',
        'shareable curated moodboards with subtle grid layouts for design reviews.',
        'command-palette search tuned for instant keyboard navigation across thousands of items.',
      ],
      stack: ['typescript', 'vite', 'express', 'fts5', 'cloudflare workers', 'framer motion'],
    },
  ],

  projects: [
    {
      id: 'w1',
      slug: 'monsoon-roasters',
      name: 'monsoon roasters',
      type: 'specialty coffee storefront',
      category: 'commerce',
      role: 'design & full-stack build',
      year: '2026',
      client: 'monsoon roasters, pune',
      url: 'https://monsoonroasters.example',
      summary:
        'a tactile direct-to-consumer coffee shop with roast-profile filtering, subscription swaps, and lightning-fast checkout.',
      challenge:
        'their legacy storefront felt sluggish on mobile networks and made managing recurring bean subscriptions frustrating for regulars.',
      outcome:
        'rebuilt the storefront around edge-cached product views and a single-drawer subscription manager, lifting mobile conversion and repeat orders noticeably.',
      metrics: [
        { label: 'mobile conversion lift', value: 38, prefix: '+', suffix: '%' },
        { label: 'median page load', value: 0.7, suffix: 's', decimals: 1 },
      ],
      stack: ['react', 'typescript', 'stripe', 'node.js'],
      mockupVariant: 'monsoon-coffee',
      gradientToken: 'mock-2',
    },
    {
      id: 'w2',
      slug: 'kora-ledger',
      name: 'kora ledger',
      type: 'treasury & invoicing workspace',
      category: 'platform',
      role: 'lead frontend engineer',
      year: '2025',
      client: 'kora labs',
      url: 'https://koralabs.example',
      summary:
        'a calm multi-currency finance workspace for remote product agencies tracking retainers, payouts, and quarterly taxes.',
      challenge:
        'finance leads were juggling four spreadsheets and missing invoice reminders across usd, eur, and inr accounts.',
      outcome:
        'designed a keyboard-navigable ledger with instant filters, clear reconciliation states, and automated pdf invoice exports.',
      metrics: [
        { label: 'invoices processed', value: 19, suffix: 'k+' },
        { label: 'close time saved', value: 6, suffix: ' hrs/wk' },
      ],
      stack: ['react', 'typescript', 'tanstack query', 'postgres'],
      mockupVariant: 'kora-ledger',
      gradientToken: 'mock-1',
    },
    {
      id: 'w3',
      slug: 'banyan-press',
      name: 'banyan press',
      type: 'independent architecture journal',
      category: 'editorial',
      role: 'creative development',
      year: '2025',
      client: 'banyan press, bengaluru',
      url: 'https://banyanpress.example',
      summary:
        'an editorial magazine platform built for long-form architectural essays, archival photography spreads, and print issue sales.',
      challenge:
        'the editors wanted print-grade typographic rhythm and smooth article transitions without sacrificing reading comfort on small phones.',
      outcome:
        'crafted a modular essay layout engine with crisp image art direction, dark reading mode, and seamless issue subscriptions.',
      metrics: [
        { label: 'avg. read duration', value: 5.4, suffix: ' min', decimals: 1 },
        { label: 'print subscribers', value: 4200, suffix: '+' },
      ],
      stack: ['react', 'gsap', 'lenis', 'sanity cms'],
      mockupVariant: 'banyan-studio',
      gradientToken: 'mock-4',
    },
    {
      id: 'w4',
      slug: 'trailnote',
      name: 'trailnote',
      type: 'offline hiking trip planner',
      category: 'product',
      role: 'full-stack & motion',
      year: '2024',
      client: 'trailnote outdoors',
      url: 'https://trailnote.example',
      summary:
        'a collaborative route sketchbook for hikers mapping multi-day treks across the western ghats with elevation pacing and gear lists.',
      challenge:
        'existing trail tools felt cluttered with dense telemetry and broke completely once trekkers lost cellular reception.',
      outcome:
        'shipped a crisp offline-capable web app with gentle elevation charts, shared packing checklists, and clean printable route cards.',
      metrics: [
        { label: 'shared treks', value: 12400, suffix: '+' },
        { label: 'lighthouse score', value: 99, suffix: '/100' },
      ],
      stack: ['typescript', 'react', 'indexeddb', 'tailwind css'],
      mockupVariant: 'trailnote',
      gradientToken: 'mock-5',
    },
    {
      id: 'w5',
      slug: 'veranda-stays',
      name: 'veranda stays',
      type: 'boutique homestay booking site',
      category: 'commerce',
      role: 'ui architecture & build',
      year: '2024',
      client: 'veranda hospitality',
      url: 'https://verandastays.example',
      summary:
        'a warm booking platform showcasing twelve restored heritage homes across goa, konkan, and coorg with transparent seasonal pricing.',
      challenge:
        'guests dropped off during multi-step date selection and hosts struggled to update availability from their phones.',
      outcome:
        'simplified discovery to an editorial grid paired with a snappy inline availability calendar and lightweight host console.',
      metrics: [
        { label: 'direct bookings', value: 52, prefix: '+', suffix: '%' },
        { label: 'host onboarding', value: 10, suffix: ' min' },
      ],
      stack: ['react', 'node.js', 'postgresql', 'framer motion'],
      mockupVariant: 'veranda-stays',
      gradientToken: 'mock-3',
    },
    {
      id: 'w6',
      slug: 'paperfold-docs',
      name: 'paperfold',
      type: 'living changelog & product docs',
      category: 'platform',
      role: 'product design & engineering',
      year: '2023',
      client: 'northfield co',
      url: 'https://paperfold.example',
      summary:
        'a clean documentation and release-note studio helping developer tools turn markdown commits into readable public updates.',
      challenge:
        'shipping teams hated writing changelogs because their existing docs tool required fragile yaml configs and slow rebuilds.',
      outcome:
        'built a live split-pane editor with instant theme previews, keyboard search, and automated rss/webhook publishing.',
      metrics: [
        { label: 'teams publishing', value: 180, suffix: '+' },
        { label: 'build speed', value: 1.2, suffix: 's', decimals: 1 },
      ],
      stack: ['typescript', 'vite', 'express', 'markdown'],
      mockupVariant: 'paperfold',
      gradientToken: 'mock-6',
    },
  ],

  skills: [
    {
      id: 'sk-frontend',
      name: 'frontend',
      skills: ['react', 'typescript', 'next.js', 'tailwind css', 'framer motion', 'gsap'],
    },
    {
      id: 'sk-backend',
      name: 'backend',
      skills: ['node.js', 'express', 'postgresql', 'drizzle orm', 'rest & graphql'],
    },
    {
      id: 'sk-design',
      name: 'craft & ui',
      skills: ['design systems', 'figma', 'svg & motion', 'responsive layout', 'accessibility'],
    },
    {
      id: 'sk-infra',
      name: 'shipping',
      skills: ['vite', 'docker', 'cloudflare workers', 'github actions', 'observability'],
    },
    {
      id: 'sk-tools',
      name: 'daily kit',
      skills: ['neovim', 'raycast', 'linear', 'postman', 'git'],
    },
  ],

  experience: [
    {
      id: 'exp-1',
      role: 'independent full-stack developer',
      company: 'kaptitanos studio',
      location: 'pune, india',
      period: '2023 — present',
      summary:
        'partnering directly with founders and product teams to design, architect, and launch web applications and bespoke marketing sites.',
      highlights: [
        'delivered 20+ production launches across developer tools, commerce, and editorial media.',
        'built and grew tempo and kiln from weekend prototypes to active paid products.',
      ],
    },
    {
      id: 'exp-2',
      role: 'senior frontend engineer',
      company: 'kora labs',
      location: 'bengaluru / remote',
      period: '2021 — 2023',
      summary:
        'led the core web application team building financial workflows, shared design tokens, and real-time reporting dashboards.',
      highlights: [
        'cut initial bundle size by 46% and stabilized interaction latency across dense ledger views.',
        'mentored four engineers on accessible component architecture and automated testing.',
      ],
    },
    {
      id: 'exp-3',
      role: 'full-stack software engineer',
      company: 'northfield digital',
      location: 'pune, india',
      period: '2019 — 2021',
      summary:
        'built client storefronts, headless cms publishing pipelines, and internal api integrations for consumer brands.',
      highlights: [
        'migrated legacy monoliths to modular typescript services and edge-cached react frontends.',
      ],
    },
  ],

  education: [
    {
      id: 'edu-1',
      degree: 'b.e. in computer engineering',
      institution: 'savitribai phule pune university',
      location: 'pune, india',
      period: '2015 — 2019',
      summary:
        'graduated with distinction. focused on human-computer interaction, database internals, and web systems.',
    },
  ],

  achievements: [
    {
      id: 'ach-1',
      title: 'product of the day (#2)',
      issuer: 'maker launchboard',
      year: '2025',
      detail: 'tempo finished second overall on launch day with over 2,100 makers signing up in the first 24 hours.',
    },
    {
      id: 'ach-2',
      title: 'site of the week nominee',
      issuer: 'indie web index',
      year: '2024',
      detail: 'recognized for banyan press — balancing editorial calm, dark-mode reading comfort, and smooth scroll pacing.',
    },
    {
      id: 'ach-3',
      title: 'open-source maintainer',
      issuer: 'github community',
      year: '2023 — 2026',
      detail: 'small collection of accessible react hooks and tiny svg helpers with 3.4k+ combined stars.',
    },
  ],

  sections: {
    loader: { visible: true, label: 'loading world' },
    brands: { visible: true, label: 'trusted by teams & founders i have built with' },
    apps: {
      visible: true,
      eyebrow: 'things i run',
      heading: 'apps built & shipped solo.',
      subheading: 'small, focused software products maintained in the open with real daily users.',
    },
    work: {
      visible: true,
      eyebrow: 'selected work',
      heading: '50+ websites. a few favorites.',
      subheading: 'a curated slice of storefronts, product interfaces, and editorial sites.',
    },
    about: {
      visible: true,
      eyebrow: 'about me',
      heading: 'builder, tinkerer, pixel enthusiast.',
    },
    experience: {
      visible: true,
      eyebrow: 'career',
      heading: 'experience',
    },
    education: {
      visible: true,
      eyebrow: 'background',
      heading: 'education',
    },
    achievements: {
      visible: true,
      eyebrow: 'highlights',
      heading: 'achievements',
    },
    resume: {
      visible: true,
      heading: 'want the tidy one-page version?',
      subheading: 'download a clean copy of my resume with experience, stack, and selected outcomes.',
    },
    contact: {
      visible: true,
      eyebrow: 'contact',
      heading: 'building something? say hi.',
      subheading: 'open for freelance builds, product audits, or a quick chat about an idea you are shaping.',
    },
  },

  settings: {
    headerCtaLabel: 'book a call',
    headerCtaUrl: '#contact',
    navItems: [
      { id: 'work', label: 'work', href: '#work' },
      { id: 'apps', label: 'apps', href: '#apps' },
      { id: 'about', label: 'about', href: '#about' },
      { id: 'contact', label: 'contact', href: '#contact' },
    ],
    workCategories: [
      { id: 'all', label: 'all' },
      { id: 'product', label: 'product' },
      { id: 'platform', label: 'platform' },
      { id: 'editorial', label: 'editorial' },
      { id: 'commerce', label: 'commerce' },
    ],
    footerNote: 'made in pune',
    storageThemeKey: 'kaptitanos-theme',
    sessionLoaderKey: 'kaptitanos-loader-seen',
  },
};
