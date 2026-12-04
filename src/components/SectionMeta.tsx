import { NAV_IDS } from '../config/site';
import { useI18n } from '../i18n';

/** All sections in page order, the hero first: the source of the "// 02.00 SEC_SERVICES" and "INDEX [02 / 06]" lines. */
export const SECTION_ORDER = ['profile', ...NAV_IDS] as const;

const code = (label: string) =>
  label
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_');

/** Technical index line at the top or bottom of a section, after the reference design. Decorative. */
export function SectionMeta({ id }: { id: (typeof SECTION_ORDER)[number] }) {
  const { t } = useI18n();
  const position = SECTION_ORDER.indexOf(id) + 1;
  const number = String(position).padStart(2, '0');
  const label = id === 'profile' ? t.sections.home : t.nav[id];
  return (
    <div className="section-meta" aria-hidden="true">
      <span>
        // {number}.00 SEC_{code(label)}
      </span>
      <span>
        {t.sections.index.toUpperCase()} [{number} / {String(SECTION_ORDER.length).padStart(2, '0')}]
      </span>
    </div>
  );
}
