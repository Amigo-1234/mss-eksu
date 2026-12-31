"use client";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, dayToDate, formatDate, formatMonth, hijri } from "@/lib/dates";
import { cn } from "@/lib/utils";

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Gregorian month with the Hijri day beneath each date. */
export function IslamicCalendar({ today, adjustment }: { today: string; adjustment: number }) {
  const [offset, setOffset] = useState(0);
  const first = useMemo(() => {
    const d = new Date(`${today.slice(0, 7)}-01T12:00:00Z`);
    d.setUTCMonth(d.getUTCMonth() + offset);
    return d.toISOString().slice(0, 10);
  }, [today, offset]);
  const { lead, days } = useMemo(() => {
    const d = new Date(`${first}T12:00:00Z`);
    const count = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    return { lead: (d.getUTCDay() + 6) % 7, days: Array.from({ length: count }, (_, i) => { const iso = addDays(first, i); return { iso, h: hijri(iso, adjustment) }; }) };
  }, [first, adjustment]);
  const [a, b] = [days[0].h, days[days.length - 1].h];
  const range = a.month === b.month ? `${a.monthName} ${a.year}` : `${a.monthName}${a.year !== b.year ? ` ${a.year}` : ""} to ${b.monthName} ${b.year}`;
  const arrow = "grid size-11 place-items-center rounded-full border border-ink/25 hover:bg-sage";
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div aria-live="polite"><h2 className="display text-heading">{range}</h2><p className="mt-1 text-muted">{formatMonth(dayToDate(first))}</p></div>
        <div className="flex gap-2"><button type="button" className={arrow} onClick={() => setOffset((o) => o - 1)} aria-label="Previous month"><ChevronLeft aria-hidden className="size-5" /></button><button type="button" className={arrow} onClick={() => setOffset((o) => o + 1)} aria-label="Next month"><ChevronRight aria-hidden className="size-5" /></button></div>
      </div>
      <div className="mt-7 grid grid-cols-7 border-l border-t border-line bg-white text-center">
        {WEEK.map((w) => <div key={w} className="border-b border-r border-line py-2 text-xs font-semibold text-muted">{w}</div>)}
        {Array.from({ length: lead }, (_, i) => <div key={`e${i}`} className="border-b border-r border-line bg-ivory" />)}
        {days.map(({ iso, h }) => (
          <div key={iso} aria-current={iso === today ? "date" : undefined} className={cn("flex min-h-14 flex-col items-center justify-center border-b border-r border-line sm:min-h-16", iso === today && "bg-emerald text-white")}>
            <span className="sr-only">{formatDate(dayToDate(iso))}, {h.day} {h.monthName}</span>
            <span aria-hidden className="text-lg font-semibold leading-tight tabular-nums">{Number(iso.slice(8))}</span>
            <span aria-hidden className={cn("text-xs tabular-nums", iso === today ? "text-gold-light" : h.day === 1 ? "font-semibold text-laterite" : "text-muted")}>{h.day}</span>
          </div>
        ))}
        {Array.from({ length: (7 - ((lead + days.length) % 7)) % 7 }, (_, i) => <div key={`t${i}`} className="border-b border-r border-line bg-ivory" />)}
      </div>
      <p className="mt-3 text-sm text-muted">The smaller number is the Hijri day. The new Islamic day begins at Maghrib.</p>
    </div>
  );
}
