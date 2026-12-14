import { describe, expect, it } from 'vitest';
import { SUPPORTED_LOCALES } from '../src/i18n';
import { contextBlocks } from '../src/content/impact/context';
import { JUSTICE_REFERENCE_YEAR, justiceIndicators, justiceSources } from '../src/content/impact/justice';
import { PILLAR_IDS } from '../src/content/pillars';
import { BRAZIL_OUTLINE } from '../src/content/impact/brazilOutline';
import { profile } from '../src/content/profile';
import { BRAZIL_ASPECT, lonLatToPoint, outlinePoints, pointInPolygon } from '../src/components/impact/brazilMap';

const nonEmpty = (value: Record<string, string>) => SUPPORTED_LOCALES.every((locale) => (value[locale] ?? '').trim().length > 0);

describe('context blocks', () => {
  it('has four blocks, each with figure, note, problem, role, proof and https sources in every locale', () => {
    expect(contextBlocks).toHaveLength(4);
    for (const block of contextBlocks) {
      for (const field of [block.value, block.valueNote, block.problem, block.myRole]) expect(nonEmpty(field)).toBe(true);
      if (block.note) expect(nonEmpty(block.note)).toBe(true);
      expect(block.evidence.length).toBeGreaterThan(0);
      for (const link of block.evidence) {
        expect(link.href.startsWith('#')).toBe(true);
        expect(nonEmpty(link.label)).toBe(true);
      }
      expect(block.sources.length).toBeGreaterThan(0);
      for (const source of block.sources) {
        expect(source.url.startsWith('https://')).toBe(true);
        expect(nonEmpty(source.label)).toBe(true);
      }
    }
    expect(new Set(contextBlocks.map((block) => block.id)).size).toBe(contextBlocks.length);
  });

  it('follows the pillar order (legal data → AI evaluation → security, GRC and privacy) and covers all three', () => {
    const order = contextBlocks.map((block) => PILLAR_IDS.indexOf(block.pillar));
    expect(order.every((value, index) => index === 0 || value >= order[index - 1]!)).toBe(true);
    expect(new Set(contextBlocks.map((block) => block.pillar))).toEqual(new Set(PILLAR_IDS));
  });

  it('uses Justiça em Números 2026 (base year 2025) and the 2026 IBPT count', () => {
    const byId = Object.fromEntries(contextBlocks.map((block) => [block.id, block]));
    expect(byId['digital-justice']!.value['pt-BR']).toBe('75,5 mi');
    expect(byId['digital-justice']!.valueNote['pt-BR']).toContain('40,9 milhões');
    expect(byId['digital-justice']!.valueNote['pt-BR']).toContain('99,7%');
    expect(byId['digital-justice']!.valueNote['pt-BR']).toContain('Justiça em Números 2026');
    expect(byId['norms']!.value['pt-BR']).toBe('8,62 mi');
    expect(byId['norms']!.valueNote['pt-BR']).toContain('setembro de 2026');
    expect(byId['court-security']!.sources.some((source) => source.url.startsWith('https://brasscom.org.br/'))).toBe(true);
  });

  it('keeps discarded, unverified figures off the page', () => {
    const text = contextBlocks.flatMap((block) => [block.valueNote.en, block.problem.en, block.note?.en ?? '']).join(' ');
    expect(text).not.toMatch(/157/);
    expect(text).not.toMatch(/13 attacks/);
  });
});

describe('international comparison (detail of the first block)', () => {
  it('keeps the reference year and the headline ratio reported by the CNJ comparison', () => {
    expect(JUSTICE_REFERENCE_YEAR).toBe(2024);
    const byId = Object.fromEntries(justiceIndicators.map((indicator) => [indicator.id, indicator]));
    expect(byId['new-cases-per-100']!.brazil / byId['new-cases-per-100']!.eu).toBeCloseTo(4.18, 2);
    expect(byId['new-cases-per-judge']!.brazil / byId['new-cases-per-judge']!.eu).toBeCloseTo(8.4, 1);
  });

  it('labels per-inhabitant rates per 100 inhabitants (consistent with 39.4 M new cases / ~212 M inhabitants)', () => {
    const rate = justiceIndicators.find((indicator) => indicator.id === 'new-cases-per-100')!;
    expect(rate.unit['pt-BR']).toMatch(/por 100 habitantes/);
    expect(rate.unit.en).toMatch(/per 100 inhabitants/);
    expect((39_400_000 / 212_600_000) * 100).toBeCloseTo(rate.brazil, 0);
  });

  it('shows at most three indicators with localized labels, units and https sources', () => {
    expect(justiceIndicators.length).toBeLessThanOrEqual(3);
    for (const indicator of justiceIndicators) {
      expect(nonEmpty(indicator.label)).toBe(true);
      expect(nonEmpty(indicator.unit)).toBe(true);
      expect(indicator.brazil).toBeGreaterThan(0);
      expect(indicator.eu).toBeGreaterThan(0);
    }
    for (const source of justiceSources) {
      expect(source.url.startsWith('https://')).toBe(true);
      expect(nonEmpty(source.label)).toBe(true);
    }
  });
});

describe('Brazil outline', () => {
  it('has a plausible outline: hundreds of points inside Brazil’s bounding box, about as tall as wide', () => {
    expect(BRAZIL_OUTLINE.length).toBeGreaterThan(150);
    for (const [lon, lat] of BRAZIL_OUTLINE) {
      expect(lon).toBeGreaterThanOrEqual(-74.1);
      expect(lon).toBeLessThanOrEqual(-33.7);
      expect(lat).toBeGreaterThanOrEqual(-34.9);
      expect(lat).toBeLessThanOrEqual(5.3);
    }
    expect(BRAZIL_ASPECT).toBeGreaterThan(0.85);
    expect(BRAZIL_ASPECT).toBeLessThan(1.15);
  });

  it('places Brasília inside the polygon and the Atlantic outside', () => {
    const polygon = outlinePoints(600, 600);
    expect(pointInPolygon(lonLatToPoint(-47.9, -15.8, 600, 600), polygon)).toBe(true);
    expect(pointInPolygon(lonLatToPoint(-35, -25, 600, 600), polygon)).toBe(false);
  });
});

describe('profile presentation', () => {
  it('has no photograph field', () => {
    expect('photo' in profile).toBe(false);
    expect(profile.links.length).toBeGreaterThanOrEqual(3);
  });
});
