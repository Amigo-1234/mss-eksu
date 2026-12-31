"use client";
import { Bookmark as Icon } from "lucide-react";
import { useBookmarks, type Bookmark } from "@/hooks/use-bookmarks";
import { Button } from "@/components/ui/button";

export function BookmarkButton({ item, label = "Save", savedLabel = "Saved", ...props }: { item: Bookmark; label?: string; savedLabel?: string } & Omit<React.ComponentProps<typeof Button>, "children" | "onClick">) {
  const { has, toggle } = useBookmarks();
  const saved = has(item.id);
  return (
    <Button {...props} aria-pressed={saved} onClick={() => toggle(item)}>
      <Icon aria-hidden className={saved ? "fill-current" : undefined} />{saved ? savedLabel : label}
    </Button>
  );
}
