"use client";
import { useLocalStorage } from "./use-local-storage";

export type SavedKind = "reading" | "event" | "programme" | "resource" | "opportunity" | "place";

export interface Bookmark {
  id: string;
  title: string;
  excerpt: string;
  arabic?: string;
  href: string;
  /** Absent on anything saved before kinds existed, which was all reading. */
  kind?: SavedKind;
}
const EMPTY: Bookmark[] = [];

export function useBookmarks() {
  const [bookmarks, set] = useLocalStorage<Bookmark[]>("bookmarks", EMPTY);
  return {
    bookmarks,
    has: (id: string) => bookmarks.some((b) => b.id === id),
    toggle: (b: Bookmark) =>
      set((prev) => (prev.some((x) => x.id === b.id) ? prev.filter((x) => x.id !== b.id) : [b, ...prev])),
  };
}
