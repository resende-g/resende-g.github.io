import { useRef } from 'react';
import { justiceIndicators, justiceSources } from '../../content/impact/justice';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { format, useI18n } from '../../i18n';
import { BarRow, Legend } from './Bars';
import { formatRatio } from './format';
import { SourceList } from './SourceList';

/**
 * Brazil vs. European Union, reference year 2024, as a collapsible detail of the first Context block. Bars grow when
 * the opened chart enters the viewport (complete from the start with reduced motion); values are always in the DOM.
 */
export function JusticeComparison() {
  const { t, tr, locale } = useI18n();
  const reduced = useReducedMotion();
  const chartRef = useRef<HTMLDivElement>(null);
  const active = useInView(chartRef) || reduced;
  const copy = t.context.comparison;

  return (
    <details className="ctx-detail">
      <summary className="ctx-detail__summary">{copy.toggle}</summary>
      <div className={`justice__chart${active ? ' is-visible' : ''}`} ref={chartRef} role="group" aria-label={copy.chartLabel}>
        <Legend
          items={[
            { tone: 'brazil', label: copy.brazil },
            { tone: 'eu', label: copy.eu },
          ]}
        />
        {justiceIndicators.map((indicator, index) => {
          const max = Math.max(indicator.brazil, indicator.eu);
          return (
            <div className="cmp" key={indicator.id}>
              <div className="cmp__head">
                <span className="cmp__label">{tr(indicator.label)}</span>
                <span className="cmp__unit">{tr(indicator.unit)}</span>
                <span className="cmp__ratio">{format(copy.ratio, { n: formatRatio(indicator.brazil, indicator.eu, locale) })}</span>
              </div>
              <BarRow name={copy.brazil} value={indicator.brazil} max={max} tone="brazil" decimals={indicator.decimals} index={index * 2} />
              <BarRow name={copy.eu} value={indicator.eu} max={max} tone="eu" decimals={indicator.decimals} index={index * 2 + 1} />
            </div>
          );
        })}
        <p className="ctx-block__note">{copy.periodNote}</p>
        <SourceList sources={justiceSources} />
      </div>
    </details>
  );
}
