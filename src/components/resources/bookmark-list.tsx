"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useHydrated } from "@/hooks/use-local-storage";
import { kindOf, savedGroups } from "@/lib/saved";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export function BookmarkList() {
  const { bookmarks, toggle } = useBookmarks();
  if (!useHydrated()) return <p role="status" className="py-10 text-muted">Opening your saved items</p>;
  if (!bookmarks.length)
    return <EmptyState as="h2" title="Nothing saved yet" body="Tap the bookmark on a verse, a programme, a place or an article and it will be waiting for you here."><Button asChild><Link href="/resources/quran">Open the Qur&apos;an</Link></Button><Button asChild variant="outline"><Link href="/resources/adhkar">Open adhkar</Link></Button></EmptyState>;
  const groups = savedGroups.map((g) => ({ ...g, items: bookmarks.filter((b) => kindOf(b) === g.kind) })).filter((g) => g.items.length);
  return (
    <div className="space-y-14">{groups.map((g) => <section key={g.kind}><h2 className="display mb-4 text-heading text-emerald">{g.label}</h2>
    <ul className="border-b border-line">
      {g.items.map((b) => (
        <li key={b.id} className="border-t border-line py-7">
          <div className="flex items-start justify-between gap-5"><h3 className="text-lg font-semibold"><Link href={b.href} className="link-line">{b.title}</Link></h3><button type="button" onClick={() => toggle(b)} aria-label={`Remove ${b.title}`} className="-mt-2 grid size-11 shrink-0 place-items-center rounded-full text-muted hover:bg-sage"><Trash2 aria-hidden className="size-[1.1rem]" /></button></div>
          {b.arabic && <p lang="ar" dir="rtl" className="arabic line-clamp-2 text-right text-2xl text-emerald">{b.arabic}</p>}
          <p className="mt-2 line-clamp-3 max-w-[64ch] text-muted">{b.excerpt}</p>
        </li>
      ))}
    </ul></section>)}</div>
  );
}
