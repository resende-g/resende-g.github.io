import { profile } from '../content/profile';
import { useI18n } from '../i18n';

/** Short proof points right below the hero: what can be checked further down the page, without internal numbers. */
export function ProofStrip() {
  const { t, tr } = useI18n();
  return (
    <ul className="proof glass" aria-label={t.hero.proofLabel}>
      {profile.proofs.map((item, index) => (
        <li key={index} className="proof__item">
          {tr(item)}
        </li>
      ))}
    </ul>
  );
}
