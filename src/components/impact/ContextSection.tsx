import type { ReactNode } from 'react';
import { contextBlocks, type ContextBlock } from '../../content/impact/context';
import { useI18n } from '../../i18n';
import { PillarChip } from '../PillarChip';
import { BrazilOutline } from './BrazilOutline';
import { JusticeComparison } from './JusticeComparison';
import { JusticeStatue } from './JusticeStatue';
import { SourceList } from './SourceList';

/** Illustrations and details that belong to one block; the text itself always comes from content/impact/context.ts. */
const FIGURES: Partial<Record<ContextBlock['id'], ReactNode>> = {
  'court-security': <BrazilOutline />,
};
const DETAILS: Partial<Record<ContextBlock['id'], ReactNode>> = {
  'digital-justice': <JusticeComparison />,
};

function Block({ block }: { block: ContextBlock }) {
  const { t, tr } = useI18n();
  const headingId = `ctx-${block.id}`;
  const figure = FIGURES[block.id];

  return (
    <article className="ctx-block glass" aria-labelledby={headingId}>
      <PillarChip pillar={block.pillar} />
      <div className={`ctx-block__figure-row${figure ? ' has-figure' : ''}`}>
        <div>
          <h3 id={headingId} className="ctx-block__value">
            {tr(block.value)}
          </h3>
        </div>
        {figure && <div className="ctx-block__figure">{figure}</div>}
      </div>
      <p className="ctx-block__problem">{tr(block.problem)}</p>
      <div className="ctx-block__role">
        <h4 className="ctx-block__role-title">{t.context.myRole}</h4>
        <p>{tr(block.myRole)}</p>
      </div>
      <ul className="ctx-block__evidence" aria-label={t.context.evidence}>
        {block.evidence.map((link) => (
          <li key={link.href}>
            <a className="link-pill" href={link.href}>
              {tr(link.label)}
            </a>
          </li>
        ))}
      </ul>
      {DETAILS[block.id]}
      {block.note && <p className="ctx-block__note">{tr(block.note)}</p>}
      <SourceList sources={block.sources} />
    </article>
  );
}

/**
 * Context, at the end of the page: the bridge from the problem to the profile. A strip with the four figures and what
 * each counts; the full blocks (problem → where I come in → proof → sources), the statue and the verified notes sit
 * behind "See more". Blocks are ordered by pillar.
 */
export function ContextSection() {
  const { t, tr } = useI18n();
  return (
    <section className="context" id="context" aria-labelledby="context-title">
      <header className="context__header glass">
        <h2 id="context-title" className="context__title">
          {t.context.title}
        </h2>
        <p className="context__lead">{t.context.lead}</p>
        <ul className="ctx-strip">
          {contextBlocks.map((block) => (
            <li key={block.id} className="ctx-strip__item">
              <strong className="ctx-strip__value">{tr(block.value)}</strong>
              <span className="ctx-strip__label">{tr(block.valueNote)}</span>
            </li>
          ))}
        </ul>
        <details className="ctx-more">
          <summary className="ctx-more__summary">{t.context.seeMore}</summary>
          <div className="context__statue">
            <JusticeStatue title={t.context.statueAlt} />
          </div>
          <div className="context__grid">
            {contextBlocks.map((block) => (
              <Block key={block.id} block={block} />
            ))}
          </div>
        </details>
      </header>
    </section>
  );
}
