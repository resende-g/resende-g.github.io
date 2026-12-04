import { describe, expect, it } from 'vitest';
import { activeSection, buildRunway, runwayTransform, scrollForOffset, tiltAt } from '../src/components/flythrough/runway';

const geometry = buildRunway({ viewportHeight: 1000, runwayHeight: 8000, maxTilt: 40 });

describe('3D runway geometry', () => {
  it('places the reading line in the lower part of the screen', () => {
    expect(geometry.readingLine).toBe(740);
    expect(geometry.maxScroll).toBe(8000 - 740 - 40);
  });

  it('starts flat and tips back to the full tilt over a short scroll', () => {
    expect(tiltAt(geometry, 0)).toBe(0);
    expect(tiltAt(geometry, 350)).toBeCloseTo(20);
    expect(tiltAt(geometry, 5000)).toBe(40);
  });

  it('keeps the page in place at the top: the plane pivots on the reading line', () => {
    expect(runwayTransform(geometry, 0)).toBe('translate3d(-50%, 740px, 0) rotateX(0.000deg) translate3d(0, -740.0px, 0)');
  });

  it('clamps the scroll to the length of the page', () => {
    expect(runwayTransform(geometry, 99999)).toContain(`translate3d(0, ${-(geometry.maxScroll + 740)}.0px, 0)`);
  });

  it('maps anchors to a scroll offset just before the reading line', () => {
    expect(scrollForOffset(geometry, 0)).toBe(0);
    expect(scrollForOffset(geometry, 3000)).toBe(3000 - 444);
    expect(scrollForOffset(geometry, 999999)).toBe(geometry.maxScroll);
  });

  it('reports the section whose top has reached the reading line', () => {
    const tops = [0, 1200, 3000];
    expect(activeSection(tops, geometry, 0)).toBe(0);
    expect(activeSection(tops, geometry, 700)).toBe(1);
    expect(activeSection(tops, geometry, 5000)).toBe(2);
  });
});
