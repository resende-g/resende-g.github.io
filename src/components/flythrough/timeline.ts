/**
 * Pure geometry of the 3D flythrough: turns a scroll offset into the camera position and, for every section, its
 * depth, vertical offset and opacity. Kept free of the DOM so it can be unit-tested.
 *
 * The scroll is split into one stop per section. At each stop the camera holds still for a moment, then the section
 * scrolls vertically inside the viewport (its "dwell", only when it is taller than the space available), then the
 * camera flies forward to the next section, which has been waiting further down the Z axis.
 */

export interface TimelineInput {
  /** Rendered height of each section, in pixels. */
  heights: number[];
  /** Distance from the top of the viewport to the top of each section while it is in focus. */
  tops: number[];
  viewportHeight: number;
  /** Space kept free under a section when it has scrolled to its end. */
  bottomGap: number;
  /** Scroll length of a still hold at the start of each stop. */
  hold: number;
  /** Scroll length of a flight between two sections. */
  flight: number;
}

export interface Stop {
  /** Scroll offset where the camera arrives at this section. */
  start: number;
  /** Scroll offset where its vertical scrolling starts and ends. */
  dwellStart: number;
  dwellEnd: number;
  dwell: number;
}

export interface Timeline {
  stops: Stop[];
  /** Total scroll length of the flythrough (the last section ends at its dwell). */
  length: number;
  flight: number;
}

export function buildTimeline(input: TimelineInput): Timeline {
  const { heights, tops, viewportHeight, bottomGap, hold, flight } = input;
  const stops: Stop[] = [];
  let cursor = 0;
  heights.forEach((height, index) => {
    const available = viewportHeight - (tops[index] ?? 0) - bottomGap;
    const dwell = Math.max(0, Math.ceil(height - available));
    const start = cursor;
    const dwellStart = start + (index === 0 ? 0 : hold);
    const dwellEnd = dwellStart + dwell;
    stops.push({ start, dwellStart, dwellEnd, dwell });
    cursor = dwellEnd + (index < heights.length - 1 ? flight : 0);
  });
  return { stops, length: cursor, flight };
}

const smoothstep = (t: number) => t * t * (3 - 2 * t);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Continuous camera position in "section units": 2 means at the third section, 2.5 halfway to the fourth. */
export function cameraAt(timeline: Timeline, scroll: number): number {
  const { stops, flight } = timeline;
  const s = clamp(scroll, 0, timeline.length);
  for (let index = 0; index < stops.length; index += 1) {
    const stop = stops[index]!;
    const next = stops[index + 1];
    if (!next || s < next.start) {
      if (s <= stop.dwellEnd || !next) return index;
      return index + smoothstep(clamp((s - stop.dwellEnd) / flight, 0, 1));
    }
  }
  return stops.length - 1;
}

export interface SectionPose {
  /** translateZ in pixels: negative is further away, positive has flown past toward the viewer. */
  z: number;
  /** translateY in pixels, from the top of the viewport. */
  y: number;
  opacity: number;
  /** True for the section the camera is at (it alone takes pointer input). */
  active: boolean;
}

export function poseOf(timeline: Timeline, scroll: number, camera: number, index: number, top: number, depth: number): SectionPose {
  const stop = timeline.stops[index];
  if (!stop) return { z: 0, y: top, opacity: 0, active: false };
  const z = (camera - index) * depth;
  const scrolled = clamp(scroll - stop.dwellStart, 0, stop.dwell);
  // Ahead: appears only once the camera starts flying toward it, so it never shows through the section being read.
  // Passed: fades out quickly while it grows toward the viewer.
  const opacity = z >= 0 ? clamp(1 - z / (0.55 * depth), 0, 1) : clamp(1.25 * (1 + z / depth), 0, 1);
  return { z, y: top - scrolled, opacity, active: Math.abs(camera - index) < 0.35 };
}

/** Scroll offset that brings a point `offset` pixels below the top of section `index` into view. */
export function scrollFor(timeline: Timeline, index: number, offset: number, visible: number): number {
  const stop = timeline.stops[index];
  if (!stop) return 0;
  const inside = clamp(offset - visible / 3, 0, stop.dwell);
  return stop.dwellStart + inside;
}
