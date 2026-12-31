"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Printer } from "lucide-react";
import { juz } from "@/data/juz";
import { useHydrated, useLocalStorage } from "@/hooks/use-local-storage";
import { useMinute } from "@/hooks/use-now";
import { usePrayerSettings } from "@/hooks/use-prayer-settings";
import { addDays, dayToDate, formatParts, formatTime, lagosDay } from "@/lib/dates";
import { dayTimes } from "@/lib/prayer";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NONE: number[] = [];

/** Thirty lamps, lit in any order. No streaks, dates or comparison: only what you have read. */
export function QuranTracker({ names }: { names: Record<number, string> }) {
  const [done, setDone] = useLocalStorage<number[]>("ramadan-quran", NONE);
  const ready = useHydrated();
  const [at, setAt] = useState(0);
  const lit = ready ? done : NONE;
  const [s, v] = juz[at];
  const on = lit.includes(at + 1);
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-center">
      <div role="group" aria-label="The thirty parts of the Qur'an" className="grid grid-cols-6 gap-x-2 gap-y-3 sm:grid-cols-10">
        {juz.map((_, i) => {
          const read = lit.includes(i + 1);
          return <button key={i} type="button" aria-pressed={at === i} onClick={() => setAt(i)} className="group pb-1"><span style={{ clipPath: "url(#arch)" }} className={cn("display flex aspect-[4/5] items-end justify-center pb-1.5 text-xl transition-colors sm:text-2xl", read ? "bg-gold-light text-emerald-dark" : "bg-white/10 text-ivory group-hover:bg-white/20")}><span className="sr-only">Part </span>{i + 1}{read && <span className="sr-only">, read</span>}</span><span aria-hidden className={cn("mx-auto mt-1.5 block h-0.5 w-6 rounded-full", at === i ? "bg-gold-light" : "bg-transparent")} /></button>;
        })}
      </div>
      <div aria-live="polite">
        <p className="text-ivory/75">Part {at + 1} begins at</p><p className="display mt-1 text-heading">{names[s]}, verse {v}</p>
        <div className="mt-6 flex flex-wrap gap-3"><Button variant={on ? "outline" : "gold"} onClick={() => setDone((p) => (on ? p.filter((x) => x !== at + 1) : [...p, at + 1]))}>{on ? "Mark as not read" : <><Check aria-hidden />I have read this</>}</Button><Button asChild variant="outline"><Link href={`/resources/quran/${s}#ayah-${v}`}>Open it</Link></Button></div>
        <p className="mt-6 text-ivory/75" role="status">{lit.length === 30 ? "All thirty. May Allah accept it." : `${lit.length} of 30 read.`} Kept on this device only. {lit.length > 0 && <button type="button" onClick={() => setDone([])} className="min-h-11 underline underline-offset-4">Clear and begin again</button>}</p>
      </div>
    </div>
  );
}

export function FastingTimes({ start, days = 30, renderedAt }: { start: string; days?: number; renderedAt: string }) {
  const [settings] = usePrayerSettings();
  const today = lagosDay(useMinute() ?? new Date(renderedAt));
  const [open, setOpen] = useState(false);
  const rows = useMemo(() => Array.from({ length: days }, (_, i) => { const day = addDays(start, i); return { day, t: dayTimes(day, settings) }; }), [start, days, settings]);
  const from = today > start && today <= addDays(start, days - 1) ? rows.findIndex((r) => r.day === today) : 0;
  const shown = open ? rows : rows.slice(from, from + 7);
  return (
    <div>
      <table className="w-full border-collapse text-left tabular-nums">
        <thead><tr className="border-b border-gold/50 text-ivory/75"><th scope="col" className="py-3 font-semibold">Day</th><th scope="col" className="py-3 font-semibold">Fajr<span className="block text-xs font-normal">stop eating</span></th><th scope="col" className="py-3 font-semibold">Maghrib<span className="block text-xs font-normal">break the fast</span></th></tr></thead>
        <tbody>{shown.map((r) => { const p = formatParts(dayToDate(r.day)); return <tr key={r.day} aria-current={r.day === today ? "date" : undefined} className={cn("border-b border-white/12", r.day === today && "text-gold-light")}><th scope="row" className="py-3 font-normal"><span className="display mr-3 inline-block w-7 text-2xl">{rows.indexOf(r) + 1}</span>{p.weekday} {p.day} {p.month}</th><td className="py-3 font-semibold">{formatTime(r.t.fajr).toLowerCase()}</td><td className="py-3 font-semibold">{formatTime(r.t.maghrib).toLowerCase()}</td></tr>; })}</tbody>
      </table>
      <div className="no-print mt-5 flex flex-wrap gap-3"><Button size="sm" variant="outline" onClick={() => setOpen(!open)}>{open ? "Show one week" : `Show all ${days} days`}</Button>{open && <Button size="sm" variant="outline" onClick={() => window.print()}><Printer aria-hidden />Print</Button>}</div>
    </div>
  );
}
