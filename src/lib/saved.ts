import type { Bookmark, SavedKind } from "@/hooks/use-bookmarks";

export const savedGroups: { kind: SavedKind; label: string }[] = [
  { kind: "programme", label: "Weekly programmes" }, { kind: "event", label: "Events" }, { kind: "place", label: "Prayer places" },
  { kind: "opportunity", label: "Opportunities" }, { kind: "resource", label: "Study resources" }, { kind: "reading", label: "Reading" },
];
export const kindOf = (b: Bookmark): SavedKind => b.kind ?? "reading";
