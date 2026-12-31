"use client";
import { Bookmark as Icon } from "lucide-react";
import { useBookmarks, type Bookmark } from "@/hooks/use-bookmarks";
import { cn } from "@/lib/utils";

/** Compact save control for rows and cards. */
export function SaveIcon({ item, className }: { item: Bookmark; className?: string }) {
  const { has, toggle } = useBookmarks();
  const saved = has(item.id);
  return (
    <button type="button" aria-pressed={saved} aria-label={`${saved ? "Saved" : "Save"}: ${item.title}`} onClick={() => toggle(item)} className={cn("grid size-11 shrink-0 place-items-center rounded-full border border-current/25 text-emerald transition-colors hover:bg-sage", saved && "border-emerald bg-emerald text-gold-light hover:bg-forest", className)}>
      <Icon aria-hidden className={cn("size-[1.1rem]", saved && "fill-current")} />
    </button>
  );
}
