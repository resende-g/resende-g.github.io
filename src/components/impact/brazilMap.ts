import { BRAZIL_OUTLINE } from '../../content/impact/brazilOutline';

/** Geometry of Brazil's outline (Natural Earth 1:50m, simplified) for the static illustration in the Context section. */

export interface Point {
  x: number;
  y: number;
}

const lons = BRAZIL_OUTLINE.map((p) => p[0]);
const lats = BRAZIL_OUTLINE.map((p) => p[1]);
const BOUNDS = { west: Math.min(...lons), east: Math.max(...lons), south: Math.min(...lats), north: Math.max(...lats) };
const MEAN_LAT = (BOUNDS.north + BOUNDS.south) / 2;
/** Width / height of the outline's box after the equirectangular aspect correction. */
export const BRAZIL_ASPECT = ((BOUNDS.east - BOUNDS.west) * Math.cos((MEAN_LAT * Math.PI) / 180)) / (BOUNDS.north - BOUNDS.south);

/** Outline scaled into a width × height box with the given padding (fraction of the box). */
export function outlinePoints(width: number, height: number, padding = 0.06): Point[] {
  return BRAZIL_OUTLINE.map(([lon, lat]) => lonLatToPoint(lon, lat, width, height, padding));
}

export function pointInPolygon(point: Point, polygon: Point[]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i]!;
    const b = polygon[j]!;
    if (a.y > point.y !== b.y > point.y && point.x < ((b.x - a.x) * (point.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

export function lonLatToPoint(lon: number, lat: number, width: number, height: number, padding = 0.06): Point {
  const innerW = width * (1 - 2 * padding);
  const innerH = height * (1 - 2 * padding);
  const scale = Math.min(innerW / BRAZIL_ASPECT, innerH);
  const boxW = scale * BRAZIL_ASPECT;
  const boxH = scale;
  return {
    x: (width - boxW) / 2 + ((lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * boxW,
    y: (height - boxH) / 2 + ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * boxH,
  };
}
