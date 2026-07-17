import { useCallback, useSyncExternalStore } from "react";

/**
 * Small typed wrapper over localStorage so persistence can be swapped for a
 * hosted store later (Phase 5) without touching components.
 */
const PREFIX = "fall-line:v1:";

type Listener = () => void;
const listeners = new Map<string, Set<Listener>>();
const cache = new Map<string, unknown>();

function read<T>(key: string, fallback: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  let value = fallback;
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw !== null) value = JSON.parse(raw) as T;
  } catch {
    // corrupted or unavailable storage — fall back silently
  }
  cache.set(key, value);
  return value;
}

function write<T>(key: string, value: T): void {
  cache.set(key, value);
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // storage full/unavailable — state still lives in memory for the session
  }
  listeners.get(key)?.forEach((fn) => fn());
}

/** React hook: persistent state shared across components under one key. */
export function usePersistent<T>(
  key: string,
  fallback: T,
): [T, (next: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback(
    (fn: Listener) => {
      let set = listeners.get(key);
      if (!set) listeners.set(key, (set = new Set()));
      set.add(fn);
      return () => set.delete(fn);
    },
    [key],
  );
  const value = useSyncExternalStore(subscribe, () => read(key, fallback));
  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = read(key, fallback);
      write(key, next instanceof Function ? next(prev) : next);
    },
    [key, fallback],
  );
  return [value, setValue];
}
