"use client";
import Link from "next/link";
import { useMemo } from "react";
import { MapPin } from "lucide-react";
import { prayerConfig } from "@/config/prayer";
import { useNow } from "@/hooks/use-now";
import { usePrayerSettings } from "@/hooks/use-prayer-settings";
import { formatDate, formatTime, formatWeekday, hijri, lagosDay } from "@/lib/dates";
import { dayTimes, prayerNow } from "@/lib/prayer";
import { NextPrayer } from "./next-prayer";
import { PrayerArcade } from "./prayer-arcade";

export function useToday(renderedAt: string) {
  const now = useNow();
  const [settings] = usePrayerSettings();
  const base = now ?? new Date(renderedAt);
  const iso = lagosDay(base);
  const times = useMemo(() => dayTimes(iso, settings), [iso, settings]);
  const info = now ? prayerNow(now, settings) : null;
  return { now, base, iso, times, info, settings, hijriDate: hijri(iso, settings.hijriAdjustment) };
}

export function TodaySection({ renderedAt, children }: { renderedAt: string; children?: React.ReactNode }) {
  const { now, base, times, info, hijriDate } = useToday(renderedAt);
  return (
    <section aria-labelledby="today-title" className="relative bg-ivory">
      <div className="shell section">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-end">
          <div>
            <h2 id="today-title" className="text-lg font-semibold text-emerald">Today at MSSN EKSU</h2>
            <div className="mt-4 md:mt-7"><NextPrayer info={info} now={now} /></div>
          </div>
          <PrayerArcade times={times} next={info?.next.id ?? null} tomorrowFajr={info?.next.tomorrow ? info.next.at : null} />
        </div>
        <div className="mt-7 grid gap-x-16 gap-y-5 border-t border-line pt-6 md:mt-12 md:pt-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            <div><dt className="text-sm text-muted">{formatWeekday(base)}</dt><dd className="font-semibold">{formatDate(base)}</dd></div>
            <div><dt className="text-sm text-muted">Hijri date</dt><dd className="font-semibold">{hijriDate.day} {hijriDate.monthName} {hijriDate.year}</dd></div>
          </dl>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
            <p className="max-w-[52ch] text-sm leading-relaxed text-muted">
              <span className="mb-1 flex items-center gap-1.5 font-semibold text-ink"><MapPin aria-hidden className="size-4 text-laterite" /><span className="tabular-nums">{prayerConfig.location.name}{now && `, ${formatTime(now).toLowerCase()}`}</span></span>
              Calculated times. For congregational prayer and Jumu&apos;ah, follow your mosque&apos;s own timetable.
            </p>
            <Link href="/prayer-times" className="link-line shrink-0 self-start py-1 font-semibold text-emerald">Full timetable</Link>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
