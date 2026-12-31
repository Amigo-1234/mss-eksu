"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import type { Dhikr } from "@/types/content";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useNow } from "@/hooks/use-now";
import { lagosDay } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/shared/copy-button";
import { BookmarkButton } from "./bookmark-button";
import { ARABIC_SIZES, ReaderControls, useReaderSettings } from "./reader";

type SetId = "morning" | "evening" | "duas";
const TITLES: Record<SetId, string> = { morning: "Morning", evening: "Evening", duas: "Duas" };
interface Progress { day: string; counts: Record<string, number> }
const NONE: Progress = { day: "", counts: {} };

export function AdhkarReader({ sets }: { sets: Record<SetId, Dhikr[]> }) {
  const wanted = useSearchParams().get("set");
  const now = useNow();
  const [chosen, setChosen] = useState<SetId | null>(null);
  const hour = now ? Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Africa/Lagos" }).format(now)) : 6;
  const active = chosen ?? (wanted && wanted in TITLES ? (wanted as SetId) : hour >= 15 ? "evening" : "morning");
  const { size, translation } = useReaderSettings();
  const [stored, setProgress] = useLocalStorage<Progress>("adhkar", NONE);
  const day = now ? lagosDay(now) : "";
  const counts = stored.day === day ? stored.counts : {};
  const list = sets[active];
  const counted = active !== "duas";
  const done = list.filter((d) => (counts[`${active}-${d.id}`] ?? 0) >= d.repeat).length;
  const tap = (d: Dhikr) => {
    const key = `${active}-${d.id}`;
    setProgress({ day, counts: { ...counts, [key]: Math.min(d.repeat, (counts[key] ?? 0) + 1) } });
    navigator.vibrate?.(12);
  };
  return (
    <div>
      <div className="sticky top-0 z-30 -mx-5 border-b border-line bg-ivory px-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <div role="group" aria-label="Collection" className="flex gap-6">
            {(Object.keys(TITLES) as SetId[]).map((id) => <button key={id} type="button" aria-pressed={active === id} onClick={() => setChosen(id)} className={cn("min-h-14 border-b-[3px] text-lg transition-colors", active === id ? "border-gold font-semibold text-emerald" : "border-transparent text-muted")}>{TITLES[id]}</button>)}
          </div>
          <ReaderControls className="hidden py-2 sm:flex" />
        </div>
        {counted && <div role="progressbar" aria-label="Completed today" aria-valuemin={0} aria-valuemax={list.length} aria-valuenow={done} className="h-0.5 bg-line"><div className="h-full origin-left bg-forest transition-transform duration-500 ease-out-soft" style={{ transform: `scaleX(${done / list.length})` }} /></div>}
      </div>
      <ReaderControls className="mt-4 sm:hidden" />
      {counted && (
        <div className="mt-5 flex min-h-11 items-center justify-between gap-4 text-muted">
          <p aria-live="polite">{done === list.length ? "All done. May Allah accept it from you." : `${done} of ${list.length} done today`}</p>
          {done > 0 && <Button variant="quiet" size="sm" onClick={() => setProgress({ day, counts: Object.fromEntries(Object.entries(counts).filter(([k]) => !k.startsWith(active))) })}><RotateCcw aria-hidden />Start again</Button>}
        </div>
      )}
      <ol key={active} className="animate-[fade-in_.5s]">
        {list.map((d) => {
          const n = counts[`${active}-${d.id}`] ?? 0;
          const complete = n >= d.repeat;
          return (
            <li key={d.id} className="border-b border-line py-10">
              <h2 className="text-lg font-semibold">{d.title}</h2>
              <p lang="ar" dir="rtl" className="arabic mt-4 text-right text-emerald" style={{ fontSize: `${ARABIC_SIZES[size]}rem` }}>{d.arabic}</p>
              {translation && <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.75]">{d.translation}</p>}
              <p className="mt-3 text-sm text-muted"><a href={d.href} className="link-line font-semibold text-emerald" {...(d.kind === "hadith" && { target: "_blank", rel: "noopener" })}>{d.reference}</a>{d.kind === "quran" ? `, translation ${d.translator}` : ""}{d.note ? `. Three times, morning and evening: ${d.note}` : ""}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {counted && (
                  <button type="button" onClick={() => tap(d)} disabled={complete} className={cn("flex min-h-14 min-w-32 items-center justify-center gap-2 rounded-[3px] px-6 text-lg font-semibold tabular-nums transition-[background-color,transform] active:scale-[0.97]", complete ? "bg-sage text-forest" : "bg-emerald text-white hover:bg-forest")}>
                    {complete ? <><Check aria-hidden className="size-5" />Done</> : d.repeat === 1 ? "Mark read" : `${n} / ${d.repeat}`}<span className="sr-only">, {d.title}</span>
                  </button>
                )}
                <CopyButton variant="outline" size="sm" label="Copy" text={`${d.arabic}\n\n${d.translation}\n${d.reference}`} />
                <BookmarkButton variant="outline" size="sm" item={{ id: `dhikr-${d.id}`, title: d.title, excerpt: d.translation, arabic: d.arabic, href: `/resources/adhkar?set=${active}` }} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
