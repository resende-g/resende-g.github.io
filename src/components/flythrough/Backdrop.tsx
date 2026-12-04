import { forwardRef, useImperativeHandle, useRef } from 'react';

export interface BackdropHandle {
  /** progress: 0 at the top of the page, 1 at its end. tilt: 0 flat, 1 fully tipped back. */
  update: (progress: number, tilt: number) => void;
}

/** Wireframe cube: two squares joined at the corners. */
function cube(size: number, depth: number) {
  const d = depth;
  return (
    <>
      <rect x={0} y={0} width={size} height={size} />
      <rect x={d} y={-d} width={size} height={size} />
      <line x1={0} y1={0} x2={d} y2={-d} />
      <line x1={size} y1={0} x2={size + d} y2={-d} />
      <line x1={0} y1={size} x2={d} y2={size - d} />
      <line x1={size} y1={size} x2={size + d} y2={size - d} />
    </>
  );
}

/** Wireframe torus: a ring of tilted ellipses. */
function torus(radius: number, tube: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const cx = Math.cos(angle) * radius;
    const cy = Math.sin(angle) * radius * 0.45;
    return <ellipse key={i} cx={cx} cy={cy} rx={tube * 0.5} ry={tube} transform={`rotate(${(angle * 180) / Math.PI} ${cx} ${cy})`} />;
  });
}

/** Wireframe tower: stacked boxes in a simple oblique projection. */
function tower(width: number, floors: number, floorHeight: number) {
  const depth = width * 0.5;
  const height = floors * floorHeight;
  return (
    <>
      <rect x={0} y={-height} width={width} height={height} />
      <polygon points={`0,${-height} ${depth},${-height - depth * 0.6} ${width + depth},${-height - depth * 0.6} ${width},${-height}`} />
      <polygon points={`${width},0 ${width + depth},${-depth * 0.6} ${width + depth},${-height - depth * 0.6} ${width},${-height}`} />
      {Array.from({ length: floors - 1 }, (_, i) => (
        <line key={i} x1={0} y1={-(i + 1) * floorHeight} x2={width} y2={-(i + 1) * floorHeight} />
      ))}
    </>
  );
}

/**
 * The dark space around the runway: wide orbit arcs and a few wireframe objects (cube, torus, towers, an
 * icosahedron-like outline) that drift and turn slowly with the scroll. Purely decorative.
 */
export const Backdrop = forwardRef<BackdropHandle>(function Backdrop(_, ref) {
  const orbits = useRef<SVGGElement>(null);
  const left = useRef<SVGGElement>(null);
  const right = useRef<SVGGElement>(null);
  const low = useRef<SVGGElement>(null);

  useImperativeHandle(ref, () => ({
    update(progress, tilt) {
      orbits.current?.setAttribute('transform', `rotate(${(progress * 24 - 6).toFixed(2)} 800 1500)`);
      left.current?.setAttribute('transform', `translate(150 ${(260 - progress * 160).toFixed(1)}) rotate(${(progress * 90).toFixed(1)} 40 40)`);
      right.current?.setAttribute('transform', `translate(1440 ${(380 + progress * 120).toFixed(1)}) rotate(${(-progress * 60).toFixed(1)})`);
      low.current?.setAttribute('transform', `translate(1330 ${(1000 - tilt * 30 - progress * 60).toFixed(1)})`);
    },
  }));

  return (
    <svg className="fly-backdrop" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g ref={orbits} className="fly-backdrop__orbits">
        {[700, 900, 1120, 1380].map((r) => (
          <circle key={r} cx={800} cy={1500} r={r} />
        ))}
        <circle cx={800} cy={1500} r={1000} className="fly-backdrop__dashed" />
      </g>
      <g ref={left} className="fly-backdrop__shape">
        {cube(80, 34)}
      </g>
      <g ref={right} className="fly-backdrop__shape">
        {torus(70, 26, 18)}
      </g>
      <g ref={low} className="fly-backdrop__shape">
        {tower(46, 6, 22)}
        <g transform="translate(70 0)">{tower(36, 9, 18)}</g>
      </g>
      <g className="fly-backdrop__shape" transform="translate(1460 140)">
        <polygon points="0,-46 40,-23 40,23 0,46 -40,23 -40,-23" />
        <polyline points="0,-46 0,0 40,23" />
        <polyline points="0,0 -40,23" />
        <polyline points="-40,-23 0,0 40,-23" />
      </g>
    </svg>
  );
});
