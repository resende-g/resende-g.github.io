/**
 * English UI strings. This file defines the dictionary shape;
 * every other locale must provide the same keys (enforced by the `Dictionary` type).
 */
export const en = {
  meta: {
    title: 'Gabriel Almeida Resende — Legal Data & AI | Security, GRC & Privacy | Law & Technology',
    description:
      'Portfolio of Gabriel Almeida Resende: information security with a focus on compliance, GRC and privacy (LGPD), at the intersection of law and technology, with legal data quality and legal AI evaluation as differentiators. Open to new opportunities and project-based work.',
  },
  nav: {
    label: 'Main navigation',
    menu: 'Menu',
    services: 'Services',
    curriculum: 'Curriculum',
    projects: 'Projects',
    research: 'Research',
    context: 'Context',
    skipToContent: 'Skip to content',
  },
  language: {
    label: 'Language',
  },
  hero: {
    contactCta: 'Get in touch',
    servicesCta: 'Services',
    projectsCta: 'Projects',
    downloadCv: 'Download CV',
    photoAlt: 'Photo of Gabriel Almeida Resende, wearing glasses, a white shirt and a black tie, in front of a brick wall',
    proofLabel: 'Highlights',
    profilesLabel: 'Professional and academic profiles',
  },
  panels: {
    services: { title: 'Services', lead: 'Evidence, traceability and control run through the three pillars. This is what I can do for your team or project, based on the experience and projects shown on this page.' },
    projects: { title: 'Projects', lead: 'A case study from my professional work, then personal and team projects. Descriptions follow each project’s README; status reflects what is documented there.' },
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
    showDetails: 'Show details',
    present: 'Present',
  },
  projects: {
    repository: 'Source code',
    demo: 'Live prototype',
    site: 'Project website',
    closedSource: 'Closed source',
    technologies: 'Technologies',
    status: 'Status',
    role: 'Contribution',
    architecture: 'Architecture',
    plannedModulesToggle: 'Planned modules ({n})',
    pillars: 'Pillars',
    connection: 'Connection with my work',
    caseStudy: {
      method: 'Method',
      automated: 'What I automated',
      skills: 'Transferable skills',
    },
    statusValues: {
      planning: 'Planning',
      experimental: 'Experimental',
      prototype: 'Prototype',
      preMvp: 'Pre-MVP',
      mvp: 'MVP',
      firstRelease: 'First public release',
      released: 'Released',
      professional: 'Professional experience',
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
  pillars: {
    legalData: 'Legal data',
    aiEvaluation: 'AI evaluation',
    securityGrc: 'Security, GRC & Privacy',
  },
  context: {
    title: 'Context: Brazilian justice runs on data',
    lead: 'Four public figures show where court data, and the AI that reads it, can fail, and where my work comes in.',
    statueAlt: 'Stylized illustration of the statue “A Justiça” by Alfredo Ceschiatti, in front of the Supreme Federal Court in Brasília: a seated, blindfolded figure with a sword across her lap.',
    seeMore: 'See more',
    myRole: 'Where I come in',
    evidence: 'Proof on this page',
    sources: 'Sources',
    comparison: {
      toggle: 'International comparison, 2024',
      brazil: 'Brazil',
      eu: 'European Union',
      ratio: '{n}× in Brazil',
      chartLabel: 'Comparison of judicial indicators between Brazil and the European Union, 2024',
      periodNote: 'Reference year 2024, released with the 2025 reports (CNJ with CEPEJ data). Comparison with the EU only; not a world ranking.',
    },
  },
  footer: {
    builtWith: 'Static site hosted on GitHub Pages. No tracking or analytics.',
    source: 'Site source code',
  },
} as const;

/** Recursively maps every string leaf of `en` to `string`, so other locales may differ in text but not in shape. */
type Shape<T> = { readonly [K in keyof T]: T[K] extends string ? string : Shape<T[K]> };

export type Dictionary = Shape<typeof en>;
