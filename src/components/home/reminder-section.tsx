"use client";
import Link from "next/link";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import type { Reminder } from "@/types/content";
import { useNow } from "@/hooks/use-now";
import { lagosDay } from "@/lib/dates";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/shared/copy-button";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";
import { BookmarkButton } from "@/components/resources/bookmark-button";
import { ArchOutline } from "@/components/ornament/arch";

export function ReminderSection({ reminders, renderedAt }: { reminders: Reminder[]; renderedAt: string }) {
  const now = useNow();
  const [step, setStep] = useState(0);
  const dayNumber = Math.floor(Date.parse(`${lagosDay(now ?? new Date(renderedAt))}T00:00:00Z`) / 864e5);
  const r = reminders[(dayNumber + step) % reminders.length];
  const text = `${r.arabic}\n\n${r.translation}\n${r.reference}`;
  return (
    <section aria-labelledby="reminder-title" className="relative isolate overflow-clip bg-sage">
      <div aria-hidden className="absolute -left-32 bottom-0 -z-10 hidden aspect-[4/5] h-[27rem] text-forest/25 lg:block">
        <ArchOutline /><ArchOutline className="inset-[4%] size-[92%]" /><ArchOutline className="inset-[8.5%] size-[83%] opacity-60" />
      </div>
      <div className="shell section">
        <div className="flex items-center justify-between gap-6 lg:ml-[16%]">
          <h2 id="reminder-title" className="text-lg font-semibold text-emerald">{step === 0 ? "Today's reminder" : "Another reminder"}</h2>
          <Button variant="quiet" size="sm" className="text-emerald" onClick={() => setStep((s) => s + 1)}><RefreshCw aria-hidden />Show another</Button>
        </div>
        <figure key={r.id} className="mt-6 animate-[fade-in_.6s] lg:ml-[16%]">
          <blockquote>
            <p lang="ar" dir="rtl" className="arabic text-right text-[clamp(1.75rem,1.2rem+2.4vw,3.35rem)] text-emerald">{r.arabic}</p>
            <p className="display mt-5 max-w-[34ch] md:mt-8 text-[clamp(1.55rem,1.2rem+1.4vw,2.4rem)] leading-[1.22]">{r.translation}</p>
          </blockquote>
          <figcaption className="mt-4 text-ink md:mt-6/80">
            <Link href={r.href} className="link-line font-semibold text-emerald" {...(r.kind === "hadith" && { target: "_blank", rel: "noopener" })}>{r.reference}</Link>
            <span className="ml-3 text-sm">{r.kind === "quran" ? `Translation: ${r.translator}` : r.translator}</span>
          </figcaption>
        </figure>
        <div className="mt-5 flex md:mt-8 flex-wrap gap-2.5 text-emerald lg:ml-[16%]">
          <CopyButton variant="outline" size="sm" text={text} label="Copy" />
          <WhatsAppShare variant="outline" size="sm" text={text} path="/" label="Share" />
          <BookmarkButton variant="outline" size="sm" item={{ id: `reminder-${r.id}`, title: r.reference, excerpt: r.translation, arabic: r.arabic, href: r.href }} />
        </div>
      </div>
    </section>
  );
}
