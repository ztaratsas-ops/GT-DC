import raw from "../data/seed.json";
import type { Activity, Seed } from "../types";
import {
  EXPANSION_ACTIVITIES,
  EXPANSION_NEIGHBORHOODS,
} from "../data/expansion";

export const seed = raw as unknown as Seed;

export const activeCity = seed.meta.activeCity;
export const city = seed.cities[activeCity];

/**
 * The 73 hand-written seed activities plus the curated expansion pool.
 * Seed stays the source of truth for its own entries — the expansion is
 * strictly additive and lives in src/data/expansion.ts.
 */
export const activities: Activity[] = [
  ...seed.activities,
  ...EXPANSION_ACTIVITIES,
].filter((a) => a.city === activeCity);

/** Neighborhood pin coordinates: seed's list wins on conflicts. */
export const neighborhoodCoords: Record<string, [number, number]> = {
  ...EXPANSION_NEIGHBORHOODS,
  ...city.neighborhoods,
};

/** Activities have no ids in the seed; names are unique and stable. */
export const activityKey = (a: Activity) => a.name;

export const categories = [...new Set(activities.map((a) => a.category))].sort();

/** Home neighborhood = the one whose pin sits closest to home. */
export const homeNeighborhood = (() => {
  const home = city.home.coords;
  if (!home) return null;
  let best: string | null = null;
  let bestD = Infinity;
  for (const [name, [lat, lng]] of Object.entries(neighborhoodCoords)) {
    const d = (lat - home[0]) ** 2 + (lng - home[1]) ** 2;
    if (d < bestD) {
      bestD = d;
      best = name;
    }
  }
  return best;
})();

/**
 * "Open in Maps" deep link — a Google Maps search by name, not stored
 * coordinates, so directions start from wherever she actually is.
 */
export function mapsUrl(a: Activity): string {
  const q = `${a.name}, ${a.neighborhood}, Washington DC`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function neighborhoodMapsUrl(name: string): string {
  const q = `${name}, Washington DC`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export const METRO_LINE_COLORS: Record<string, string> = {
  Red: "var(--color-metro-red)",
  Orange: "var(--color-metro-orange)",
  Blue: "var(--color-metro-blue)",
  Green: "var(--color-metro-green)",
  Yellow: "var(--color-metro-yellow)",
  Silver: "var(--color-metro-silver)",
};

/** Walk / None / anything unknown gets chalk-dim, not a Metro color. */
export function lineColor(metroLine: string): string {
  return METRO_LINE_COLORS[metroLine] ?? "var(--color-chalk-dim)";
}
