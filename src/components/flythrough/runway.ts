/**
 * Geometry of the 3D runway: the whole page is one plane that tips back as you scroll, so what you have read recedes
 * toward a horizon at the top of the screen and what comes next arrives from the bottom. The plane pivots on a fixed
 * "reading line"; the point of the page that sits on that line is shown at its true size. Kept free of the DOM so it
 * can be unit-tested.
 */

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

export interface RunwayConfig {
  viewportHeight: number;
  /** Height of the page plane (the sections laid out as a normal column). */
  runwayHeight: number;
  /** Final tilt, in degrees. */
  maxTilt: number;
}

export interface RunwayGeometry {
  /** Screen y of the reading line, where the plane pivots. */
  readingLine: number;
  /** Scroll length during which the page tips from flat to `maxTilt`. */
  tiltDistance: number;
  /** Last useful scroll offset: the end of the page has just passed the reading line. */
  maxScroll: number;
  maxTilt: number;
}

export function buildRunway({ viewportHeight, runwayHeight, maxTilt }: RunwayConfig): RunwayGeometry {
  const readingLine = Math.round(viewportHeight * 0.74);
  return {
    readingLine,
    tiltDistance: Math.round(viewportHeight * 0.7),
    maxScroll: Math.max(0, Math.round(runwayHeight - readingLine - viewportHeight * 0.04)),
    maxTilt,
  };
}

/** Tilt at a scroll offset: flat at the very top (the page starts as an ordinary page), full tilt after a short scroll. */
export function tiltAt(geometry: RunwayGeometry, scroll: number): number {
  return geometry.maxTilt * smoothstep(clamp(scroll / geometry.tiltDistance, 0, 1));
}

/** CSS transform for the plane (positioned at left: 50%, transform-origin 50% 0). */
export function runwayTransform(geometry: RunwayGeometry, scroll: number): string {
  const s = clamp(scroll, 0, geometry.maxScroll);
  const tilt = tiltAt(geometry, s);
  const line = geometry.readingLine;
  return `translate3d(-50%, ${line}px, 0) rotateX(${tilt.toFixed(3)}deg) translate3d(0, ${(-(s + line)).toFixed(1)}px, 0)`;
}

/** Scroll offset that brings a point `offset` pixels down the page a little above the reading line. */
export function scrollForOffset(geometry: RunwayGeometry, offset: number): number {
  return clamp(Math.round(offset - geometry.readingLine * 0.6), 0, geometry.maxScroll);
}

/** Index of the section being read: the last one whose top has reached the reading line. */
export function activeSection(sectionTops: number[], geometry: RunwayGeometry, scroll: number): number {
  const reached = scroll + geometry.readingLine * 0.85;
  let active = 0;
  sectionTops.forEach((top, index) => {
    if (top <= reached) active = index;
  });
  return active;
}
