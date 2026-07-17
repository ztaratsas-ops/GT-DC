import { useMemo, useState } from "react";
import type { Activity } from "../types";
import { activities, categories, lineColor } from "../lib/data";
import { useActivityState } from "../lib/activityState";
import { Chip } from "../components/Chip";
import { DetailSheet } from "../components/DetailSheet";

type ListFilter = "all" | "free" | "notYet" | "done" | "favorites" | "priority";

const FILTERS: { value: ListFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "free", label: "Free" },
  { value: "notYet", label: "Not yet" },
  { value: "done", label: "Done" },
  { value: "favorites", label: "★ Favs" },
  { value: "priority", label: "⚑ Priority" },
];

export function ListScreen() {
  const { isDone, isFavorite, isPriority, toggleDone } = useActivityState();
  const [filter, setFilter] = useState<ListFilter>("all");
  const [selected, setSelected] = useState<Activity | null>(null);

  const doneCount = activities.filter(isDone).length;
  const pct = Math.round((doneCount / activities.length) * 100);

  const visible = useMemo(() => {
    switch (filter) {
      case "free":
        return activities.filter((a) => a.free);
      case "notYet":
        return activities.filter((a) => !isDone(a));
      case "done":
        return activities.filter(isDone);
      case "favorites":
        return activities.filter(isFavorite);
      case "priority":
        return activities.filter(isPriority);
      case "all":
        return activities;
    }
  }, [filter, isDone, isFavorite, isPriority]);

  const groups = categories
    .map((c) => ({ category: c, items: visible.filter((a) => a.category === c) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="mx-auto max-w-lg px-4 pt-5">
      <header className="mb-3 border-b-2 border-amber pb-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-chalk-dim">
          Fall Line · Washington DC
        </p>
        <h1 className="led font-display text-4xl font-bold uppercase tracking-wide">
          The List
        </h1>
      </header>

      <div className="mb-3">
        <div className="mb-1 flex justify-between font-mono text-[11px] uppercase tracking-wider text-chalk-dim">
          <span>
            {doneCount} of {activities.length} done
          </span>
          <span className="text-amber">{pct}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={doneCount}
          aria-valuemin={0}
          aria-valuemax={activities.length}
          aria-label={`${doneCount} of ${activities.length} activities done`}
          className="h-2 overflow-hidden rounded-full bg-panel"
        >
          <div
            className="h-full rounded-full bg-amber transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <Chip
            key={f.value}
            label={f.label}
            active={filter === f.value}
            onClick={() => setFilter(f.value)}
          />
        ))}
      </div>

      {groups.length === 0 && (
        <div className="border border-edge bg-panel px-4 py-8 text-center">
          <p className="led font-display text-2xl font-semibold uppercase tracking-wide">
            {filter === "done"
              ? "Nothing checked off yet"
              : filter === "favorites"
                ? "No favorites yet"
                : filter === "priority"
                  ? "Nothing flagged priority"
                  : "Nothing here"}
          </p>
          <p className="mt-2 font-mono text-xs text-chalk-dim">
            {filter === "done"
              ? "Every departure you mark done lands on this board."
              : filter === "favorites"
                ? "Tap ☆ Favorite on any activity's detail sheet."
                : filter === "priority"
                  ? "Flag ⚐ Priority on the things that have a deadline."
                  : "Try a different filter."}
          </p>
        </div>
      )}

      {groups.map((g) => (
        <section key={g.category} className="mb-5">
          <h2 className="mb-1 flex items-baseline justify-between border-b border-edge pb-1">
            <span className="led font-display text-xl font-semibold uppercase tracking-wide">
              {g.category}
            </span>
            <span className="font-mono text-[11px] text-chalk-dim">
              {g.items.filter(isDone).length}/{g.items.length}
            </span>
          </h2>
          <ul>
            {g.items.map((a) => {
              const done = isDone(a);
              return (
                <li
                  key={a.name}
                  className="flex items-center gap-3 border-b border-edge/60 py-2.5"
                >
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleDone(a)}
                    aria-label={`Mark ${a.name} ${done ? "not done" : "done"}`}
                    className="h-4.5 w-4.5 shrink-0 appearance-none rounded-xs border border-chalk-dim bg-transparent checked:border-amber checked:bg-amber checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path fill=%22%2317171A%22 d=%22M12.7 4.3 6.5 10.5 3.3 7.3l-1 1L6.5 12.5l7.2-7.2z%22/></svg>')] checked:bg-center checked:bg-no-repeat"
                  />
                  <button
                    type="button"
                    onClick={() => setSelected(a)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <span
                      className={`block truncate text-sm ${
                        done ? "text-chalk-dim line-through" : "text-chalk"
                      }`}
                    >
                      {isFavorite(a) && (
                        <span className="text-amber" aria-label="favorite">
                          ★{" "}
                        </span>
                      )}
                      {isPriority(a) && (
                        <span className="text-alert" aria-label="priority">
                          ⚑{" "}
                        </span>
                      )}
                      {a.name}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-chalk-dim">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: lineColor(a.metroLine) }}
                      />
                      {a.neighborhood} · {a.costText}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {selected && (
        <DetailSheet activity={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
