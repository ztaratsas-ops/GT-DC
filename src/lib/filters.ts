import type {
  Activity,
  BudgetChoice,
  Company,
  CompanyChoice,
  TempBand,
  TimeChoice,
} from "../types";

export interface NowFilters {
  company: CompanyChoice;
  time: TimeChoice;
  temp: TempBand;
  budget: BudgetChoice;
}

export type Dimension = "company" | "time" | "temp" | "budget";

export const DIMENSION_LABELS: Record<Dimension, string> = {
  company: "who's with you",
  time: "time",
  temp: "temperature",
  budget: "budget",
};

/** "2–3 people" reads the group-tagged pool — small-crew subset of group. */
const COMPANY_NEEDS: Record<CompanyChoice, Company> = {
  solo: "solo",
  twoThree: "group",
  group: "group",
  date: "date",
};

/** hours <= selected + buffer */
const MAX_HOURS: Record<TimeChoice, number> = {
  hour: 1.5,
  halfDay: 5,
  allDay: 24,
  dayTrip: 24,
  weekendTrip: 48,
};

export const isTrip = (t: TimeChoice) => t === "dayTrip" || t === "weekendTrip";

function matchesDimension(
  a: Activity,
  dim: Dimension,
  f: NowFilters,
): boolean {
  switch (dim) {
    case "company":
      return a.company.includes(COMPANY_NEEDS[f.company]);
    case "time":
      // Trip choices pull from day-trip-tagged activities (plus trip
      // patterns rendered separately); in-town choices cap by hours.
      if (isTrip(f.time)) return a.category === "Day Trip";
      return a.category !== "Day Trip" && a.hours <= MAX_HOURS[f.time];
    case "temp":
      return a.tempBands.includes(f.temp);
    case "budget":
      return f.budget === "anything" || a.free;
  }
}

/** Seasonal gate: only enforced inside the Aug–Dec window so it's testable. */
function inSeason(a: Activity, month: number): boolean {
  if (month < 8 || month > 12) return true;
  return a.months.includes(month);
}

const DIMS: Dimension[] = ["company", "time", "temp", "budget"];

export function matchActivities(
  all: Activity[],
  f: NowFilters,
  relaxed: ReadonlySet<Dimension>,
  month: number = new Date().getMonth() + 1,
): Activity[] {
  return all.filter(
    (a) =>
      inSeason(a, month) &&
      DIMS.every((d) => relaxed.has(d) || matchesDimension(a, d, f)),
  );
}

/**
 * For the empty state: which single filter, if loosened, would free up the
 * most departures? Returns null if even loosening one isn't enough.
 */
export function strictestDimension(
  all: Activity[],
  f: NowFilters,
  relaxed: ReadonlySet<Dimension>,
  month: number = new Date().getMonth() + 1,
): { dimension: Dimension; unlocked: number } | null {
  let best: { dimension: Dimension; unlocked: number } | null = null;
  for (const dim of DIMS) {
    if (relaxed.has(dim)) continue;
    const withRelaxed = new Set(relaxed);
    withRelaxed.add(dim);
    const n = matchActivities(all, f, withRelaxed, month).length;
    if (n > 0 && (!best || n > best.unlocked)) {
      best = { dimension: dim, unlocked: n };
    }
  }
  return best;
}

export function pickThree<T>(pool: T[]): T[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 3);
}
