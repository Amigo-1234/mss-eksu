"use client";
import { useSyncExternalStore } from "react";

let now = 0;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
const tick = () => {
  now = Math.floor(Date.now() / 1000) * 1000;
  listeners.forEach((l) => l());
};
function subscribe(l: () => void) {
  listeners.add(l);
  if (!timer) timer = setInterval(tick, 1000);
  return () => {
    listeners.delete(l);
    if (!listeners.size) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}
/** One shared one-second clock. Returns null on the server and during hydration. */
export function useNow(): Date | null {
  const t = useSyncExternalStore(
    subscribe,
    () => now || (now = Math.floor(Date.now() / 1000) * 1000),
    () => 0,
  );
  return t ? new Date(t) : null;
}

/** The same clock, but a component using it redraws once a minute instead of every second. */
export function useMinute(): Date | null {
  const t = useSyncExternalStore(
    subscribe,
    () => Math.floor((now || (now = Math.floor(Date.now() / 1000) * 1000)) / 6e4) * 6e4,
    () => 0,
  );
  return t ? new Date(t) : null;
}
