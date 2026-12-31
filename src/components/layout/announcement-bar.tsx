"use client";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import type { Announcement } from "@/types/content";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { cn } from "@/lib/utils";

/** Dismissal is applied before first paint by the inline script in the root layout. */
export function AnnouncementBar({ item }: { item: Announcement }) {
  const [dismissed, setDismissed] = useLocalStorage<string>("announcement", "");
  if (dismissed === item.id) return null;
  return (
    <aside data-announcement aria-label="Announcement" className={cn("relative z-50 text-cream", item.tone === "campaign" ? "bg-burgundy" : "bg-forest")}>
      <div className="shell flex min-h-11 items-center justify-center gap-3 pr-12 text-[0.8125rem] sm:text-sm">
        <Link href={item.href} className="group flex min-h-11 items-center gap-3 py-2">
          <span className="hidden md:inline">{item.message}</span>
          <span className="whitespace-nowrap font-medium md:hidden">{item.shortMessage}</span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-champagne">
            {item.cta}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
      {item.dismissible && (
        <button type="button" onClick={() => setDismissed(item.id)} aria-label="Dismiss announcement" className="absolute right-1 top-0 grid size-11 place-items-center opacity-75 hover:opacity-100 md:right-4">
          <X aria-hidden className="size-4" />
        </button>
      )}
    </aside>
  );
}
