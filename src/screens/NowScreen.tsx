import { useEffect, useMemo, useState } from "react";
import type {
  Activity,
  BudgetChoice,
  CompanyChoice,
  TempBand,
  TimeChoice,
} from "../types";
import { activities } from "../lib/data";
import {
  DIMENSION_LABELS,
  isTrip,
  matchActivities,
  pickThree,
  strictestDimension,
  type Dimension,
  type NowFilters,
} from "../lib/filters";
import { useWeather } from "../lib/weather";
import { Chip } from "../components/Chip";
import { DepartureRow } from "../components/DepartureRow";
import { DetailSheet } from "../components/DetailSheet";
import { TRIP_PATTERNS } from "../data/trips";

const COMPANY_OPTIONS: { value: CompanyChoice; label: string }[] = [
  { value: "solo", label: "Solo" },
  { value: "twoThree", label: "2–3 people" },
  { value: "group", label: "Group" },
  { value: "date", label: "Date" },
];
const TIME_OPTIONS: { value: TimeChoice; label: string }[] = [
  { value: "hour", label: "~1 hr" },
  { value: "halfDay", label: "Half-day" },
  { value: "allDay", label: "All-day" },
  { value: "dayTrip", label: "Day-trip" },
  { value: "weekendTrip", label: "Weekend" },
];
const TEMP_OPTIONS: { value: TempBand; label: string }[] = [
  { value: "warm", label: "Warm" },
  { value: "chilly", label: "Chilly" },
  { value: "cold", label: "Cold" },
];
const BUDGET_OPTIONS: { value: BudgetChoice; label: string }[] = [
  { value: "anything", label: "Anything" },
  { value: "free", label: "Free" },
];

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <time className="font-mono text-sm text-amber" dateTime={now.toISOString()}>
      {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
    </time>
  );
}

export function NowScreen() {
  const weather = useWeather();

  const [company, setCompany] = useState<CompanyChoice>("solo");
  const [time, setTime] = useState<TimeChoice>("hour");
  const [tempOverride, setTempOverride] = useState<TempBand | null>(null);
  const [budget, setBudget] = useState<BudgetChoice>("anything");
  const [relaxed, setRelaxed] = useState<ReadonlySet<Dimension>>(new Set());
  const [roll, setRoll] = useState(0);
  const [selected, setSelected] = useState<Activity | null>(null);

  // Auto-detected band unless she taps an override. No signal → chilly.
  const temp: TempBand = tempOverride ?? weather.band ?? "chilly";
  const filters: NowFilters = { company, time, temp, budget };

  const matches = useMemo(
    () => matchActivities(activities, filters, relaxed),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [company, time, temp, budget, relaxed],
  );
  const board = useMemo(
    () => pickThree(matches),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [matches, roll],
  );
  const allSorted = useMemo(
    () => [...matches].sort((a, b) => a.name.localeCompare(b.name)),
    [matches],
  );

  const suggestion = useMemo(
    () =>
      matches.length === 0
        ? strictestDimension(activities, filters, relaxed)
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [matches.length, company, time, temp, budget, relaxed],
  );

  const set = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setRelaxed(new Set());
  };

  const trips = isTrip(time)
    ? TRIP_PATTERNS.filter((t) => t.kind.includes(time as "dayTrip" | "weekendTrip"))
    : [];

  return (
    <div className="mx-auto max-w-lg px-4 pt-5">
      <header className="mb-4 flex items-baseline justify-between border-b-2 border-amber pb-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-chalk-dim">
            Fall Line · Washington DC
          </p>
          <h1 className="led font-display text-4xl font-bold uppercase tracking-wide">
            Departures
          </h1>
        </div>
        <Clock />
      </header>

      <fieldset className="mb-2">
        <legend className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-dim">
          Who's with you
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {COMPANY_OPTIONS.map((o) => (
            <Chip
              key={o.value}
              label={o.label}
              active={company === o.value}
              onClick={() => set(setCompany)(o.value)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-2">
        <legend className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-dim">
          How much time
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {TIME_OPTIONS.map((o) => (
            <Chip
              key={o.value}
              label={o.label}
              active={time === o.value}
              onClick={() => set(setTime)(o.value)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-2">
        <legend className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-dim">
          How cold{" "}
          {weather.status === "ok" && (
            <span className="text-amber">· auto {weather.tempF}°F</span>
          )}
          {weather.status === "error" && <span>· auto unavailable — pick one</span>}
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {TEMP_OPTIONS.map((o) => (
            <Chip
              key={o.value}
              label={o.label}
              active={temp === o.value}
              onClick={() => {
                setTempOverride(o.value);
                setRelaxed(new Set());
              }}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-4">
        <legend className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-dim">
          Budget
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {BUDGET_OPTIONS.map((o) => (
            <Chip
              key={o.value}
              label={o.label}
              active={budget === o.value}
              onClick={() => set(setBudget)(o.value)}
            />
          ))}
        </div>
      </fieldset>

      <div className="mb-2 flex items-center justify-between border-t-2 border-amber pt-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-dim">
          Now boarding · {matches.length} match{matches.length === 1 ? "" : "es"}
        </p>
        <button
          type="button"
          onClick={() => setRoll((r) => r + 1)}
          disabled={matches.length <= 3}
          className="rounded-sm border border-amber px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-amber hover:bg-amber hover:text-board disabled:cursor-not-allowed disabled:border-edge disabled:text-chalk-dim"
        >
          ⟳ Shuffle
        </button>
      </div>

      {board.length > 0 ? (
        <>
          <ul key={`${roll}-${board.map((a) => a.name).join()}`} className="board-flip">
            {board.map((a) => (
              <DepartureRow key={a.name} activity={a} onSelect={setSelected} />
            ))}
          </ul>
          {matches.length > board.length && (
            <section className="mt-5">
              <h2 className="mb-1 border-b border-edge pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-dim">
                All departures · {matches.length}
              </h2>
              <ul>
                {allSorted.map((a) => (
                  <DepartureRow
                    key={a.name}
                    activity={a}
                    onSelect={setSelected}
                    compact
                  />
                ))}
              </ul>
            </section>
          )}
        </>
      ) : trips.length === 0 ? (
        <div className="border border-edge bg-panel px-4 py-8 text-center">
          <p className="led font-display text-2xl font-semibold uppercase tracking-wide">
            No departures
          </p>
          {suggestion ? (
            <>
              <p className="mt-2 font-mono text-xs text-chalk-dim">
                The <span className="text-chalk">{DIMENSION_LABELS[suggestion.dimension]}</span>{" "}
                filter is cutting the most — loosening it frees{" "}
                {suggestion.unlocked} option{suggestion.unlocked === 1 ? "" : "s"}.
              </p>
              <button
                type="button"
                onClick={() =>
                  setRelaxed((prev) => new Set([...prev, suggestion.dimension]))
                }
                className="mt-4 rounded-sm border border-amber px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-amber hover:bg-amber hover:text-board"
              >
                Loosen {DIMENSION_LABELS[suggestion.dimension]}
              </button>
            </>
          ) : (
            <p className="mt-2 font-mono text-xs text-chalk-dim">
              Nothing runs under these conditions. Change a filter or two.
            </p>
          )}
        </div>
      ) : null}

      {trips.length > 0 && (
        <section className="mt-5">
          <h2 className="mb-2 border-b border-edge pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-dim">
            Standing routes out of the city
          </h2>
          <ul>
            {trips.map((t) => (
              <li key={t.name} className="border-b border-edge py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="led font-display text-2xl font-semibold uppercase tracking-wide">
                    {t.name}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.mapsQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-amber hover:underline"
                  >
                    Maps ↗
                  </a>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-chalk-dim">
                  {t.how}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-chalk">{t.note}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {selected && (
        <DetailSheet activity={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
