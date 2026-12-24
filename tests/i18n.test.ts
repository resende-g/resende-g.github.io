import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, FALLBACK_LOCALE, SUPPORTED_LOCALES, dictionaries, format, isLocale, pickLocale } from '../src/i18n';
import { experience } from '../src/content/experience';
import { projects } from '../src/content/projects';
import { profile } from '../src/content/profile';
import { researchGroups } from '../src/content/research';
import { CV_FILES } from '../src/config/site';
import { PILLAR_IDS } from '../src/content/pillars';
import { services } from '../src/content/services';
import { contextBlocks } from '../src/content/impact/context';

type Tree = { [key: string]: string | Tree };

function leafPaths(tree: Tree, prefix = ''): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'string' ? [path] : leafPaths(value, path);
  });
}

function emptyLeaves(tree: Tree, prefix = ''): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') return value.trim() === '' ? [path] : [];
    return emptyLeaves(value, path);
  });
}

describe('i18n configuration', () => {
  it('keeps the static HTML in English and falls back to Portuguese', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(FALLBACK_LOCALE).toBe('pt-BR');
  });

  describe('pickLocale', () => {
    it('lets a saved preference win over the browser language', () => {
      expect(pickLocale('en', ['pt-BR'])).toBe('en');
      expect(pickLocale('pt-BR', ['en-US'])).toBe('pt-BR');
    });

    it('ignores an invalid saved value', () => {
      expect(pickLocale('fr', ['en-US'])).toBe('en');
      expect(pickLocale(null, ['pt-PT'])).toBe('pt-BR');
    });

    it('maps en* to English and pt* to Portuguese, using the first matching language', () => {
      expect(pickLocale(null, ['en-GB'])).toBe('en');
      expect(pickLocale(null, ['EN'])).toBe('en');
      expect(pickLocale(null, ['pt'])).toBe('pt-BR');
      expect(pickLocale(null, ['fr-FR', 'en-US', 'pt-BR'])).toBe('en');
    });

    it('falls back to Portuguese for other or missing languages', () => {
      expect(pickLocale(null, ['de-DE', 'ja'])).toBe('pt-BR');
      expect(pickLocale(null, [])).toBe('pt-BR');
      expect(pickLocale(null, undefined)).toBe('pt-BR');
      expect(pickLocale(undefined, [''])).toBe('pt-BR');
    });
  });

  it('has a dictionary for every supported locale', () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(dictionaries[locale]).toBeDefined();
    }
  });

  it('validates locale tags strictly', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('pt-BR')).toBe(true);
    expect(isLocale('pt')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });

  it('interpolates named placeholders', () => {
    expect(format('Switch to {name}', { name: 'English' })).toBe('Switch to English');
    expect(format('No {missing} value', {})).toBe('No {missing} value');
  });
});

describe('UI dictionaries', () => {
  const reference = leafPaths(dictionaries.en as unknown as Tree).sort();

  it.each(SUPPORTED_LOCALES)('%s has the same keys as English', (locale) => {
    expect(leafPaths(dictionaries[locale] as unknown as Tree).sort()).toEqual(reference);
  });

  it.each(SUPPORTED_LOCALES)('%s has no empty strings', (locale) => {
    expect(emptyLeaves(dictionaries[locale] as unknown as Tree)).toEqual([]);
  });
});

describe('localized content', () => {
  const samples = [
    ...profile.tagline,
    profile.summary,
    ...researchGroups.flatMap((group) => [group.description, ...(group.framework ? [group.framework] : [])]),
    ...experience.flatMap((entry) => [entry.role, entry.period, ...entry.highlights, ...(entry.path ? [entry.path] : [])]),
    ...projects.flatMap((project) => [
      ...(typeof project.name === 'string' ? [] : [project.name]),
      project.description,
      ...(project.connection ? [project.connection] : []),
      ...(project.contribution ? [project.contribution] : []),
      ...(project.caseStudy
        ? [...project.caseStudy.method, project.caseStudy.automated, ...project.caseStudy.skills]
        : []),
      ...(project.modules?.map((module) => module.description) ?? []),
    ]),
  ];

  it('keeps d-BMO as one project with separately identified modules', () => {
    const dbmo = projects.find((project) => project.id === 'd-bmo');
    if (!dbmo) throw new Error('d-BMO project is missing');
    expect(projects.filter((project) => project.id === 'd-bmo')).toHaveLength(1);
    expect(dbmo.modules?.map((module) => module.name)).toContain('d-BMO Body');
    expect(dbmo.modules?.map((module) => module.name)).toContain('BMO Heart');
    expect(dbmo.modules?.map((module) => module.name)).toContain('BMO Brain');
    expect(projects.some((project) => project.id === 'd-bmo-body')).toBe(false);
  });

  it('opens Projects with the anonymized case study, which has no repository', () => {
    const [first] = projects;
    expect(first?.id).toBe('qa-case-study');
    expect(first?.status).toBe('professional');
    expect(first?.repositoryUrl).toBeUndefined();
    expect(first?.caseStudy?.method.length).toBeGreaterThanOrEqual(4);
  });

  it('gives every open project a repository, none to closed-source ones, and valid pillars in canonical order', () => {
    for (const project of projects) {
      if (project.closedSource) expect(project.repositoryUrl).toBeUndefined();
      else if (project.status !== 'professional') expect(project.repositoryUrl).toBeTruthy();
      const order = project.pillars.map((pillar) => PILLAR_IDS.indexOf(pillar));
      expect(order.every((value) => value >= 0)).toBe(true);
      expect(order.every((value, index) => index === 0 || value > order[index - 1]!)).toBe(true);
    }
  });

  it('includes Esperança (Hackathon+ TJBA 2025) with the owner’s stated contribution', () => {
    const esperanca = projects.find((project) => project.id === 'esperanca');
    expect(esperanca?.repositoryUrl).toBe('https://github.com/resende-g/Hackthon-TjBa');
    expect(esperanca?.contribution?.['pt-BR']).toContain('arquitetura');
  });

  it('includes the published GEDEP site', () => {
    const gedep = projects.find((project) => project.id === 'gedep');
    expect(gedep?.siteUrl).toBe('https://gedep-marx.github.io/');
  });

  it('has every project image in public/, with alt text for the screenshots in each locale', () => {
    for (const project of projects) {
      for (const file of [project.icon, project.screenshot?.src]) {
        if (file) expect(existsSync(`public/${file}`), file).toBe(true);
      }
      if (project.screenshot) {
        for (const locale of SUPPORTED_LOCALES) expect(project.screenshot.alt[locale].trim()).not.toBe('');
      }
    }
  });

  it('links Acetes to its public page, never to the private repository', () => {
    const acetes = projects.find((project) => project.id === 'acetes');
    expect(acetes?.siteUrl).toBe('https://resende-g.github.io/acetes-install/');
    expect(acetes?.repositoryUrl).toBeUndefined();
  });

  it('provides non-empty text for every supported locale', () => {
    for (const sample of samples) {
      for (const locale of SUPPORTED_LOCALES) {
        expect(sample[locale].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('only links to https URLs or the Lattes platform', () => {
    const urls = [...profile.links.map((link) => link.url), ...projects.flatMap((project) => [
      project.repositoryUrl ?? '',
      project.demoUrl ?? '',
      project.siteUrl ?? '',
      ...(project.modules?.map((module) => module.repositoryUrl ?? '') ?? []),
    ]), ...researchGroups.map((g) => g.url ?? '')];
    for (const url of urls.filter(Boolean)) {
      expect(url.startsWith('https://') || url.startsWith('http://lattes.cnpq.br/')).toBe(true);
    }
  });

  it('points every Context proof link at an anchor that exists on the page', () => {
    const anchors = new Set([
      ...experience.map((entry) => `#exp-${entry.id}`),
      ...services.map((service) => `#service-${service.id}`),
      ...projects.map((project) => `#project-${project.id}`),
    ]);
    for (const block of contextBlocks) {
      for (const link of block.evidence) expect(anchors.has(link.href), link.href).toBe(true);
    }
  });

  it('groups services by pillar: one per pillar, in canonical order', () => {
    expect(services.map((service) => service.pillar)).toEqual([...PILLAR_IDS]);
  });

  it('declares CV files for every locale (null allowed)', () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(locale in CV_FILES).toBe(true);
    }
  });
});
