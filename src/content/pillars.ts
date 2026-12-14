/**
 * The three pillars the whole page is organized around, always in this order:
 * legal data quality → legal AI evaluation → security, GRC and privacy (LGPD).
 * Context blocks, services and projects carry the same ids, so the reader sees one taxonomy everywhere.
 * Labels live in the dictionaries under `pillars`.
 */
export const PILLAR_IDS = ['legalData', 'aiEvaluation', 'securityGrc'] as const;
export type PillarId = (typeof PILLAR_IDS)[number];

/** Sorts pillar ids into the canonical order. */
export function byPillarOrder(a: PillarId, b: PillarId): number {
  return PILLAR_IDS.indexOf(a) - PILLAR_IDS.indexOf(b);
}
