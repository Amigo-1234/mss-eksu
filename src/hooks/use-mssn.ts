"use client";
import { useCallback, useMemo } from "react";
import { emptyPreferences, PREFERENCES_KEY, readPreferences, type MssnPreferences } from "@/lib/preferences";
import { useHydrated, useLocalStorage } from "./use-local-storage";

export function useMssn() {
  const [raw, setRaw] = useLocalStorage<unknown>(PREFERENCES_KEY, null);
  const ready = useHydrated();
  const prefs = useMemo(() => readPreferences(raw), [raw]);
  const update = useCallback((patch: Partial<MssnPreferences>) => setRaw((prev: unknown) => ({ ...readPreferences(prev), ...patch })), [setRaw]);
  const reset = useCallback(() => setRaw(emptyPreferences), [setRaw]);
  return { prefs, update, reset, ready, saved: raw !== null };
}

/** Removes everything this website keeps in the browser, not only My MSSN. */
export function clearDevice() {
  try {
    Object.keys(localStorage).filter((k) => k.startsWith("mssn:")).forEach((k) => localStorage.removeItem(k));
  } catch {
    /* Storage is blocked, so there is nothing to clear. */
  }
  window.dispatchEvent(new Event("mssn:storage"));
}
