import { useCallback } from "react";
import type { Activity } from "../types";
import { activityKey } from "./data";
import { usePersistent } from "./storage";

const EMPTY: string[] = [];

function toggle(list: string[], key: string): string[] {
  return list.includes(key) ? list.filter((k) => k !== key) : [...list, key];
}

/** Shared done/saved state for activities, persisted across sessions. */
export function useActivityState() {
  const [done, setDone] = usePersistent<string[]>("done", EMPTY);
  const [saved, setSaved] = usePersistent<string[]>("saved", EMPTY);

  const isDone = useCallback(
    (a: Activity) => done.includes(activityKey(a)),
    [done],
  );
  const isSaved = useCallback(
    (a: Activity) => saved.includes(activityKey(a)),
    [saved],
  );
  const toggleDone = useCallback(
    (a: Activity) => setDone((prev) => toggle(prev, activityKey(a))),
    [setDone],
  );
  const toggleSaved = useCallback(
    (a: Activity) => setSaved((prev) => toggle(prev, activityKey(a))),
    [setSaved],
  );

  return { done, saved, isDone, isSaved, toggleDone, toggleSaved };
}
