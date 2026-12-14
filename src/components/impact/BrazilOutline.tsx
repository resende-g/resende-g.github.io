import { useMemo } from 'react';
import { BRAZIL_ASPECT, outlinePoints } from './brazilMap';

/**
 * Brazil's outline as a small glass slab: a decorative, static illustration for the security block. It carries no data
 * and no simulated events, so it is hidden from assistive technology.
 */
export function BrazilOutline() {
  const width = 600;
  const height = Math.round(width / BRAZIL_ASPECT);
  const path = useMemo(
    () => outlinePoints(width, height).map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('') + 'Z',
    [height],
  );
  return (
    <svg className="brmap" viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="brmap-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#eceff5" />
          <stop offset="1" stopColor="#d6dbe4" />
        </linearGradient>
        <filter id="brmap-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#1e283c" floodOpacity="0.18" />
        </filter>
      </defs>
      <path d={path} fill="url(#brmap-fill)" stroke="#ffffff" strokeWidth="1.5" filter="url(#brmap-shadow)" />
    </svg>
  );
}
