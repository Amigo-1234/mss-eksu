"use client";
import Link from "next/link";
import type { EventItem } from "@/types/content";
import { weeklyProgrammes } from "@/data/weekly";
import { useMinute } from "@/hooks/use-now";
import { addDays, lagosDay, relativeDay } from "@/lib/dates";
import { occurrences } from "@/lib/schedule";

/** Today's programmes, or the next day that has one. */
export function HappeningToday({ events, renderedAt }: { events: EventItem[]; renderedAt: string }) {
  const now = useMinute() ?? new Date(renderedAt);
  const today = lagosDay(now);
  const all = occurrences(events, weeklyProgrammes, today, addDays(today, 14), now, today).filter((o) => o.state === "upcoming");
  const day = all[0]?.day;
  if (!day) return null;
  return (
    <div className="mt-7 grid md:mt-10 gap-x-16 gap-y-4 rounded-[1.5rem] bg-emerald p-5 text-ivory sm:p-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
      <h3 className="display text-heading">{day === today ? "On today" : `Next: ${relativeDay(day, today).toLowerCase() === "tomorrow" ? "tomorrow" : relativeDay(day, today)}`}</h3>
      <ul className="divide-y divide-ivory/15">{all.filter((o) => o.day === day).map((o) => <li key={o.key} className="py-3 first:pt-0 last:pb-0"><Link href={o.href} className="text-lg font-semibold hover:text-gold-light">{o.title}</Link><p className="text-ivory/75">{o.time}{o.place && `, ${o.place}`}</p></li>)}</ul>
    </div>
  );
}
