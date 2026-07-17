import { useEffect, useRef } from "react";
import type { Activity } from "../types";
import { lineColor, mapsUrl } from "../lib/data";
import { useActivityState } from "../lib/activityState";

interface DetailSheetProps {
  activity: Activity;
  onClose: () => void;
}

export function DetailSheet({ activity: a, onClose }: DetailSheetProps) {
  const { isFavorite, toggleFavorite, isPriority, togglePriority, isDone, toggleDone } =
    useActivityState();
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    sheetRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const favorite = isFavorite(a);
  const flagged = isPriority(a);
  const done = isDone(a);
  const getThere =
    a.metroLine === "Walk" || a.metroLine === "None"
      ? a.access
      : `${a.metroLine} line → ${a.access}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={a.name}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="board-flip max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-xl border border-b-0 border-edge bg-panel px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-edge" aria-hidden="true" />

        <div className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-chalk-dim">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: lineColor(a.metroLine) }}
          />
          {a.category} · {a.neighborhood}
        </div>
        <h2 className="led font-display text-3xl font-semibold uppercase tracking-wide">
          {a.name}
        </h2>

        <dl className="mt-4 space-y-2.5 font-mono text-sm">
          <div className="flex gap-3">
            <dt className="w-24 shrink-0 text-[11px] uppercase tracking-wider text-chalk-dim">
              Cost
            </dt>
            <dd>{a.costText}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-24 shrink-0 text-[11px] uppercase tracking-wider text-chalk-dim">
              From home
            </dt>
            <dd>{getThere}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-24 shrink-0 text-[11px] uppercase tracking-wider text-chalk-dim">
              Budget
            </dt>
            <dd>
              ~{a.hours} {a.hours === 1 ? "hour" : "hours"} ·{" "}
              {a.indoor ? "indoor" : "outdoor"}
            </dd>
          </div>
        </dl>

        {a.note && (
          <p className="mt-4 border-l-2 border-amber pl-3 font-body text-sm leading-relaxed text-chalk">
            {a.note}
          </p>
        )}

        <div className="mt-5 grid grid-cols-2 gap-2">
          <a
            href={mapsUrl(a)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-amber px-3 py-2.5 text-center font-mono text-xs font-medium uppercase tracking-wider text-board hover:brightness-110"
          >
            Open in Maps ↗
          </a>
          {a.url ? (
            <a
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-edge px-3 py-2.5 text-center font-mono text-xs uppercase tracking-wider text-chalk hover:border-chalk-dim"
            >
              Website ↗
            </a>
          ) : (
            <span className="rounded-sm border border-edge px-3 py-2.5 text-center font-mono text-xs uppercase tracking-wider text-chalk-dim">
              No website
            </span>
          )}
          <button
            type="button"
            aria-pressed={favorite}
            onClick={() => toggleFavorite(a)}
            className={`rounded-sm border px-3 py-2.5 font-mono text-xs uppercase tracking-wider ${
              favorite
                ? "border-amber text-amber"
                : "border-edge text-chalk hover:border-chalk-dim"
            }`}
          >
            {favorite ? "★ Favorite" : "☆ Favorite"}
          </button>
          <button
            type="button"
            aria-pressed={flagged}
            onClick={() => togglePriority(a)}
            className={`rounded-sm border px-3 py-2.5 font-mono text-xs uppercase tracking-wider ${
              flagged
                ? "border-alert text-chalk"
                : "border-edge text-chalk hover:border-chalk-dim"
            }`}
          >
            {flagged ? "⚑ Priority" : "⚐ Priority"}
          </button>
          <button
            type="button"
            aria-pressed={done}
            onClick={() => toggleDone(a)}
            className={`col-span-2 rounded-sm border px-3 py-2.5 font-mono text-xs uppercase tracking-wider ${
              done
                ? "border-amber text-amber"
                : "border-edge text-chalk hover:border-chalk-dim"
            }`}
          >
            {done ? "✓ Done" : "Mark done"}
          </button>
        </div>
      </div>
    </div>
  );
}
