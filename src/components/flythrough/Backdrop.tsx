import { forwardRef, useImperativeHandle, useRef } from 'react';
import meshUrl from '../../assets/malha-branca.webp';

export interface BackdropHandle {
  /** progress: 0 at the top of the page, 1 at its end. tilt: 0 flat, 1 fully tipped back. */
  update: (progress: number, tilt: number) => void;
}

/** Four-point star of the design standard, centred on (0, 0). */
const STAR = 'M0,-1 L0.18,-0.18 L1,0 L0.18,0.18 L0,1 L-0.18,0.18 L-1,0 L-0.18,-0.18 Z';

const STARS = [
  { x: 210, y: 150, r: 18 },
  { x: 245, y: 185, r: 9 },
  { x: 1400, y: 640, r: 22 },
  { x: 1440, y: 682, r: 10 },
  { x: 120, y: 760, r: 12 },
  { x: 1500, y: 210, r: 8 },
];

/**
 * The black space around the runway, with the ornaments the design standard allows: the distorted white mesh, pairs
 * of four-point stars and dashed orbits. They drift slowly with the scroll. Purely decorative.
 */
export const Backdrop = forwardRef<BackdropHandle>(function Backdrop(_, ref) {
  const orbits = useRef<SVGGElement>(null);
  const meshLeft = useRef<SVGImageElement>(null);
  const meshRight = useRef<SVGImageElement>(null);
  const stars = useRef<SVGGElement>(null);

  useImperativeHandle(ref, () => ({
    update(progress, tilt) {
      orbits.current?.setAttribute('transform', `rotate(${(progress * 24 - 6).toFixed(2)} 800 1500)`);
      meshLeft.current?.setAttribute('transform', `translate(${(-40 - tilt * 30).toFixed(1)} ${(-progress * 220).toFixed(1)})`);
      meshRight.current?.setAttribute('transform', `translate(${(tilt * 30).toFixed(1)} ${(progress * 180).toFixed(1)})`);
      stars.current?.setAttribute('transform', `translate(0 ${(-progress * 120).toFixed(1)})`);
    },
  }));

  return (
    <svg className="fly-backdrop" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <image ref={meshLeft} className="fly-backdrop__mesh" href={meshUrl} x={-120} y={120} width={420} height={560} />
      <image ref={meshRight} className="fly-backdrop__mesh" href={meshUrl} x={1330} y={-60} width={390} height={520} />
      <g ref={orbits}>
        {[700, 900, 1380].map((r) => (
          <circle key={r} cx={800} cy={1500} r={r} />
        ))}
        <circle cx={800} cy={1500} r={1120} className="fly-backdrop__dashed" />
      </g>
      <g ref={stars}>
        {STARS.map((star, index) => (
          <path key={index} className="fly-backdrop__star" d={STAR} transform={`translate(${star.x} ${star.y}) scale(${star.r})`} />
        ))}
      </g>
    </svg>
  );
});
