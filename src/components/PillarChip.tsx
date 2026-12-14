import type { PillarId } from '../content/pillars';
import { useI18n } from '../i18n';

/**
 * One of the three pillars, as an outlined chip in the accent color (red stays in text and outlines, never as a fill).
 * Kept apart from the technology chips so the reader sees the same taxonomy in Context, Projects and Services.
 */
export function PillarChip({ pillar }: { pillar: PillarId }) {
  const { t } = useI18n();
  return <span className={`pillar pillar--${pillar}`}>{t.pillars[pillar]}</span>;
}
