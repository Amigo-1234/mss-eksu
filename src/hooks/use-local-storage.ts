"use client";
import { useCallback, useSyncExternalStore } from "react";

const EVENT = "mssn:storage";
const cache = new Map<string, { raw: string | null; value: unknown }>();

function read<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return (cache.get(key)?.value as T) ?? fallback;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      /* Corrupt entry: fall back. */
    }
  }
  cache.set(key, { raw, value });
  return value;
}

/** State kept on this device only, shared between components and tabs. */
export function useLocalStorage<T>(name: string, fallback: T) {
  const key = `mssn:${name}`;
  const subscribe = useCallback((cb: () => void) => {
    window.addEventListener(EVENT, cb);
    window.addEventListener("storage", cb);
    return () => {
      window.removeEventListener(EVENT, cb);
      window.removeEventListener("storage", cb);
    };
  }, []);
  const value = useSyncExternalStore(subscribe, () => read(key, fallback), () => fallback);
  const set = useCallback((next: T | ((prev: T) => T)) => {
    const v = typeof next === "function" ? (next as (p: T) => T)(read(key, fallback)) : next;
    const raw = JSON.stringify(v);
    try {
      localStorage.setItem(key, raw);
      cache.set(key, { raw, value: v });
    } catch {
      cache.set(key, { raw: null, value: v });
    }
    window.dispatchEvent(new Event(EVENT));
  }, [key, fallback]);
  return [value, set] as const;
}
const noop = () => () => {};
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);
