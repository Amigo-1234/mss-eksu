"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { Reminder } from "@/types/content";
import { BookmarkButton } from "@/components/resources/bookmark-button";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";
import { Chip, ChipRow } from "@/components/ui/fields";

const kinds = { all: "All", quran: "Qur'an", hadith: "Hadith" } as const;
type Kind = keyof typeof kinds;

export function ReminderList({ items }: { items: Reminder[] }) {
  const asked = useSearchParams().get("show");
  const [picked, setPicked] = useState<Kind | null>(null);
  const kind: Kind = picked ?? (asked === "hadith" || asked === "quran" ? asked : "all");
  return (
    <div>
      <ChipRow label="Show">{(Object.keys(kinds) as Kind[]).map((k) => <Chip key={k} on={kind === k} onClick={() => setPicked(k)}>{kinds[k]}</Chip>)}</ChipRow>
      <ul className="mt-6 border-b border-line">
        {items.filter((r) => kind === "all" || r.kind === kind).map((r) => (
          <li key={r.id} id={r.id} className="grid scroll-mt-28 gap-x-14 gap-y-4 border-t border-line py-10 lg:grid-cols-2">
            <p lang="ar" dir="rtl" className="arabic text-[clamp(1.6rem,1.3rem+1.2vw,2.2rem)] text-emerald lg:order-2">{r.arabic}</p>
            <div>
              <blockquote className="text-lg leading-relaxed">{r.translation}</blockquote>
              <p className="mt-4 text-muted"><a href={r.href} target={r.href.startsWith("/") ? undefined : "_blank"} rel="noopener" className="link-line font-semibold text-emerald">{r.reference}</a>, {r.translator}</p>
              <div className="mt-5 flex flex-wrap gap-2.5"><BookmarkButton variant="outline" size="sm" item={{ id: r.id, kind: "reading", title: r.reference, excerpt: r.translation, arabic: r.arabic, href: `/resources/reminders#${r.id}` }} /><WhatsAppShare variant="outline" size="sm" label="Share" text={`${r.translation}\n(${r.reference})`} path={`/resources/reminders#${r.id}`} /></div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
