/**
 * English UI strings. This file defines the dictionary shape;
 * every other locale must provide the same keys (enforced by the `Dictionary` type).
 */
export const en = {
  meta: {
    title: 'Gabriel Almeida Resende — Data Quality & AI Evaluation | Information Security | Law & Technology',
    description:
      'Portfolio of Gabriel Almeida Resende: legal data quality, evaluation of AI systems and legal search, information security and secure web development. Open to new opportunities and project-based work.',
  },
  nav: {
    label: 'Main navigation',
    menu: 'Menu',
    services: 'Services',
    curriculum: 'Curriculum',
    projects: 'Projects',
    research: 'Research',
    impact: 'Data',
    skipToContent: 'Skip to content',
  },
  brand: {
    shortName: 'Resende',
    logoAlt: 'Resende mark',
  },
  language: {
    label: 'Language',
  },
  hero: {
    bigWord: 'Portfolio',
    greeting: "Hello, I'm",
    cardsLabel: 'Services I offer',
    contactCta: 'Get in touch',
    servicesCta: 'Services',
    projectsCta: 'Projects',
    downloadCv: 'Download CV',
    profilesLabel: 'Professional and academic profiles',
    photoAlt: 'Photo of Gabriel Almeida Resende in a white shirt and red tie',
  },
  panels: {
    services: { title: 'Services', lead: 'What I can do for your team or project, based on the experience and projects shown on this page.' },
    projects: { title: 'Projects', lead: 'Public repositories. Descriptions follow each project’s README; status reflects what is documented there.' },
    curriculum: { title: 'Curriculum', lead: 'Professional experience, academic background, and skills.' },
    research: { title: 'Research', lead: 'Academic activities, research interests, and identifiers.' },
  },
  services: {
    deliverables: 'Deliverables',
    ctaTitle: 'Hiring or need a project done?',
    ctaText: 'Tell me about the position or describe your project by email or LinkedIn.',
    emailCta: 'Send an email',
    linkedinCta: 'Message on LinkedIn',
  },
  curriculum: {
    experience: 'Professional experience',
    education: 'Academic background',
    certifications: 'Certifications & courses',
    skills: 'Skills & technologies',
  },
  experience: {
    highlightsLabel: 'Highlights',
    present: 'Present',
  },
  projects: {
    repository: 'Source code',
    demo: 'Live prototype',
    technologies: 'Technologies',
    status: 'Status',
    role: 'Contribution',
    architecture: 'Architecture',
    architectureToggle: 'Architecture ({n} modules)',
    statusValues: {
      planning: 'Planning',
      experimental: 'Experimental',
      prototype: 'Prototype',
      mvp: 'MVP',
      firstRelease: 'First public release',
    },
  },
  education: {
    statusValues: {
      completed: 'Completed',
      inProgress: 'In progress',
    },
    expected: 'expected',
  },
  research: {
    interests: 'Research interests',
    groups: 'Groups & academic activities',
    publications: 'Publications',
    identifiers: 'Academic identifiers',
  },
  contact: {
    email: 'Email',
  },
  impact: {
    title: 'Context: justice and cybersecurity in data',
    lead: 'Two public data snapshots from the fields I work in.',
    brazil: 'Brazil',
    eu: 'European Union',
    sources: 'Sources',
    justice: {
      title: 'Justice in Brazil, compared with the European Union',
      lead: 'Judicial demand in 2024, from CNJ data compared with CEPEJ data.',
      statueAlt: 'Stylized illustration of the statue “A Justiça” by Alfredo Ceschiatti, in front of the Supreme Federal Court in Brasília: a seated, blindfolded figure with a sword across her lap.',
      ratio: '{n}× in Brazil',
      chartLabel: 'Comparison of judicial indicators between Brazil and the European Union, 2024',
      periodNote: 'Reference year 2024, released with the 2025 reports. Comparison with the EU only; not a world ranking.',
    },
    cyber: {
      title: 'Cybersecurity in Brazil',
      lead: 'A demonstrative map and figures from Brasscom’s 2025 report.',
      simulationNotice: 'The map shows synthetic events drawn in your browser, not real attacks or real-time data.',
      mapLabel: 'Glass map of Brazil with animated silver streaks representing simulated cyber events',
      staticMapLabel: 'Glass map of Brazil with example silver streaks representing simulated cyber events (static version)',
      pause: 'Pause animation',
      resume: 'Resume animation',
      reducedMotion: 'Static version: your system prefers reduced motion.',
      noCanvas: 'Static version: the browser could not draw the animation.',
    },
  },
  sections: {
    home: 'Home',
    index: 'Index',
  },
  cursors: {
    /** Labels of the cursors that assemble the page, comma-separated. */
    names: 'Recruiter, Client, Designer, Developer, Gabriel, Product, QA, Legal, Data, Security',
  },
  footer: {
    builtWith: 'Static site hosted on GitHub Pages. No tracking or analytics.',
    source: 'Site source code',
  },
} as const;

/** Recursively maps every string leaf of `en` to `string`, so other locales may differ in text but not in shape. */
type Shape<T> = { readonly [K in keyof T]: T[K] extends string ? string : Shape<T[K]> };

export type Dictionary = Shape<typeof en>;
