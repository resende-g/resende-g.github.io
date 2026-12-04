import { describe, expect, it } from 'vitest';
import { buildTimeline, cameraAt, poseOf, scrollFor } from '../src/components/flythrough/timeline';

const timeline = buildTimeline({
  heights: [800, 600, 2000],
  tops: [10, 80, 80],
  viewportHeight: 900,
  bottomGap: 20,
  hold: 100,
  flight: 500,
});

describe('flythrough timeline', () => {
  it('gives a dwell only to sections taller than the space available', () => {
    expect(timeline.stops.map((stop) => stop.dwell)).toEqual([0, 0, 1200]);
  });

  it('chains hold, dwell and flight for every section', () => {
    expect(timeline.stops[1]).toEqual({ start: 500, dwellStart: 600, dwellEnd: 600, dwell: 0 });
    expect(timeline.stops[2]!.start).toBe(1100);
    expect(timeline.length).toBe(1100 + 100 + 1200);
  });

  it('moves the camera only during flights', () => {
    expect(cameraAt(timeline, 0)).toBe(0);
    expect(cameraAt(timeline, 250)).toBeCloseTo(0.5);
    expect(cameraAt(timeline, 550)).toBe(1);
    expect(cameraAt(timeline, 1800)).toBe(2);
    expect(cameraAt(timeline, 99999)).toBe(2);
  });

  it('scrolls a tall section inside the viewport while the camera holds still', () => {
    const pose = poseOf(timeline, 1200 + 300, 2, 2, 80, 1000);
    expect(pose).toMatchObject({ z: 0, y: -220, opacity: 1, active: true });
  });

  it('hides the next section while the current one is being read', () => {
    expect(poseOf(timeline, 600, 1, 2, 80, 1000).opacity).toBe(0);
    expect(poseOf(timeline, 0, 0.5, 1, 80, 1000).opacity).toBeGreaterThan(0);
  });

  it('maps an anchor inside a section to a scroll offset within its stop', () => {
    expect(scrollFor(timeline, 2, 0, 800)).toBe(1200);
    expect(scrollFor(timeline, 2, 900, 900)).toBe(1200 + 600);
    expect(scrollFor(timeline, 2, 99999, 800)).toBe(1200 + 1200);
  });
});
