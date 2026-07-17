import type { Activity } from "../types";
import { lineColor } from "../lib/data";

interface DepartureRowProps {
  activity: Activity;
  onSelect: (a: Activity) => void;
}

function formatHours(h: number): string {
  return Number.isInteger(h) ? `${h}H` : `${h}H`.replace(".5H", "½H");
}

/**
 * One "departure": line bullet · destination in condensed amber caps ·
 * neighborhood + cost in mono · hours in the right rail like a track number.
 */
export function DepartureRow({ activity: a, onSelect }: DepartureRowProps) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(a)}
        className="flex w-full items-center gap-3 border-b border-edge px-1 py-3 text-left hover:bg-panel"
      >
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 rounded-full"
          style={{ background: lineColor(a.metroLine) }}
        />
        <span className="sr-only">{a.metroLine} line.</span>
        <span className="min-w-0 flex-1">
          <span className="led block truncate font-display text-2xl leading-tight font-semibold uppercase tracking-wide">
            {a.name}
          </span>
          <span className="block truncate font-mono text-[11px] uppercase tracking-wider text-chalk-dim">
            {a.neighborhood} · {a.costText}
          </span>
        </span>
        <span className="shrink-0 border border-edge px-2 py-1 font-mono text-sm text-amber">
          {formatHours(a.hours)}
        </span>
      </button>
    </li>
  );
}
