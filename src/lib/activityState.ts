import { useCallback } from "react";
import type { Activity } from "../types";
import { activityKey } from "./data";
import { usePersistent } from "./storage";

const EMPTY: string[] = [];

// One-time migration: the old "add to list" state ("saved") becomes favorites.
try {
  const legacy = localStorage.getItem("fall-line:v1:saved");
  if (legacy !== null && localStorage.getItem("fall-line:v1:favorites") === null) {
    localStorage.setItem("fall-line:v1:favorites", legacy);
    localStorage.removeItem("fall-line:v1:saved");
  }
} catch {
  // storage unavailable — nothing to migrate
}

function toggle(list: string[], key: string): string[] {
  return list.includes(key) ? list.filter((k) => k !== key) : [...list, key];
}

/** Shared done / favorite / priority state, persisted across sessions. */
export function useActivityState() {
  const [done, setDone] = usePersistent<string[]>("done", EMPTY);
  const [favorites, setFavorites] = usePersistent<string[]>("favorites", EMPTY);
  const [priority, setPriority] = usePersistent<string[]>("priority", EMPTY);

  const isDone = useCallback(
    (a: Activity) => done.includes(activityKey(a)),
    [done],
  );
  const isFavorite = useCallback(
    (a: Activity) => favorites.includes(activityKey(a)),
    [favorites],
  );
  const isPriority = useCallback(
    (a: Activity) => priority.includes(activityKey(a)),
    [priority],
  );
  const toggleDone = useCallback(
    (a: Activity) => setDone((prev) => toggle(prev, activityKey(a))),
    [setDone],
  );
  const toggleFavorite = useCallback(
    (a: Activity) => setFavorites((prev) => toggle(prev, activityKey(a))),
    [setFavorites],
  );
  const togglePriority = useCallback(
    (a: Activity) => setPriority((prev) => toggle(prev, activityKey(a))),
    [setPriority],
  );

  return {
    done,
    favorites,
    priority,
    isDone,
    isFavorite,
    isPriority,
    toggleDone,
    toggleFavorite,
    togglePriority,
  };
}
