import type { Activity } from "../types";
import { lineColor } from "../lib/data";

interface DepartureRowProps {
  activity: Activity;
  onSelect: (a: Activity) => void;
  compact?: boolean;
}

function formatHours(h: number): string {
  return Number.isInteger(h) ? `${h}H` : `${h}H`.replace(".5H", "½H");
}

/**
 * One "departure": line bullet · destination in condensed amber caps ·
 * neighborhood + cost in mono · hours in the right rail like a track number.
 */
export function DepartureRow({ activity: a, onSelect, compact }: DepartureRowProps) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(a)}
        className={`flex w-full items-center gap-3 border-b border-edge px-1 text-left hover:bg-panel ${
          compact ? "py-2" : "py-3"
        }`}
      >
        <span
          aria-hidden="true"
          className={`shrink-0 rounded-full ${compact ? "h-2.5 w-2.5" : "h-3.5 w-3.5"}`}
          style={{ background: lineColor(a.metroLine) }}
        />
        <span className="sr-only">{a.metroLine} line.</span>
        <span className="min-w-0 flex-1">
          <span
            className={`led block truncate font-display leading-tight font-semibold uppercase tracking-wide ${
              compact ? "text-lg" : "text-2xl"
            }`}
          >
            {a.name}
          </span>
          <span className="block truncate font-mono text-[11px] uppercase tracking-wider text-chalk-dim">
            {a.neighborhood} · {a.costText}
          </span>
        </span>
        <span
          className={`shrink-0 border border-edge font-mono text-amber ${
            compact ? "px-1.5 py-0.5 text-xs" : "px-2 py-1 text-sm"
          }`}
        >
          {formatHours(a.hours)}
        </span>
      </button>
    </li>
  );
}
