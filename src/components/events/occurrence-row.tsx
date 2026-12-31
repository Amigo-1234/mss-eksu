"use client";
import Link from "next/link";
import type { Occurrence } from "@/lib/schedule";
import { cn, lowerFirst } from "@/lib/utils";
import { SaveIcon } from "@/components/resources/save-button";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";
import { CalendarLinks, WeeklyCalendarLinks } from "./calendar-links";

export const stateLabel = { upcoming: "", past: "Finished", postponed: "Postponed", cancelled: "Cancelled", unscheduled: "Date to be announced" } as const;
export const saveItem = (o: Occurrence) =>
  o.weekly
    ? { id: `weekly-${o.weekly.id}`, kind: "programme" as const, title: o.title, excerpt: `${o.weekly.day}s, ${lowerFirst(o.time)}, ${o.place}`, href: o.href }
    : { id: `event-${o.event!.slug}`, kind: "event" as const, title: o.title, excerpt: o.event!.summary, href: o.href };

export function OccurrenceRow({ o, today, actions }: { o: Occurrence; today: string; actions?: boolean }) {
  const off = o.state === "past" || o.state === "cancelled";
  return (
    <article className={cn("py-5", off && "text-muted")}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-laterite">{o.category}{o.weekly && <span className="font-normal text-muted">, every week</span>}{stateLabel[o.state] && <span className="ml-2 rounded-full bg-stone px-2.5 py-0.5 text-ink">{stateLabel[o.state]}</span>}</p>
          <h3 className={cn("mt-1 text-lg font-semibold leading-snug", o.state === "cancelled" && "line-through")}><Link href={o.href} className="hover:text-forest">{o.title}</Link></h3>
          <p className="mt-1 text-muted">{o.time}{`, ${o.place ?? "venue to be announced"}`}</p>
        </div>
        {!off && <SaveIcon item={saveItem(o)} />}
      </div>
      {actions && !off && (
        <div className="mt-4 flex flex-wrap gap-2">
          {o.weekly ? <WeeklyCalendarLinks weekly={o.weekly} today={today} /> : <CalendarLinks event={o.event!} />}
          <WhatsAppShare variant="outline" size="sm" label="Share" text={`${o.title}. ${o.weekly ? `${o.weekly.day}s, ${lowerFirst(o.time)}` : o.time}, ${o.place ?? "venue to be announced"}`} path={o.href} />
        </div>
      )}
    </article>
  );
}
