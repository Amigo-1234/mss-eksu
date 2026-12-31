"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { EventCategory, EventItem, EventState } from "@/types/content";
import { faculties } from "@/data/faculties";
import { weeklyProgrammes } from "@/data/weekly";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useMssn } from "@/hooks/use-mssn";
import { useMinute } from "@/hooks/use-now";
import { usePrayerSettings } from "@/hooks/use-prayer-settings";
import { addDays, dayToDate, daysInMonth, eventState, formatDate, formatMonth, formatParts, formatWeekday, hijri, lagosDay, monthStart, relativeDay, weekdayOf } from "@/lib/dates";
import { occurrences, type Occurrence } from "@/lib/schedule";
import { cn, plural } from "@/lib/utils";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Chip, ChipRow } from "@/components/ui/fields";
import { EventCard } from "./event-card";
import { OccurrenceRow, saveItem } from "./occurrence-row";

const VIEWS = ["month", "week", "agenda", "past"] as const;
type View = (typeof VIEWS)[number];
const names: Record<View, string> = { month: "Month", week: "Week", agenda: "Agenda", past: "Past" };
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dot: Partial<Record<EventCategory, string>> = { "Da'wah": "bg-gold", Sisters: "bg-laterite", Lectures: "bg-forest", Freshers: "bg-burgundy" };
const arrow = "grid size-11 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-sage";
const isView = (v: string | null): v is View => VIEWS.includes(v as View);

export function ProgrammeCalendar({ events, categories, renderedAt }: { events: (EventItem & { state: EventState })[]; categories: EventCategory[]; renderedAt: string }) {
  const params = useSearchParams();
  const now = useMinute() ?? new Date(renderedAt);
  const today = lagosDay(now);
  const [settings] = usePrayerSettings();
  const { prefs, ready } = useMssn();
  const { bookmarks } = useBookmarks();
  const [picked, setView] = useState<View | null>(null);
  const asked = params.get("view");
  const view: View = picked ?? (isView(asked) ? asked : "month");
  const [cursor, setCursor] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [category, setCategory] = useState<EventCategory | "All">("All");
  const [mine, setMine] = useState(false);
  const [saved, setSaved] = useState(false);

  const at = cursor ?? today;
  const first = monthStart(at);
  const weekStart = addDays(at, -weekdayOf(at));
  const [from, to] = view === "month" ? [first, addDays(first, daysInMonth(first) - 1)] : view === "week" ? [weekStart, addDays(weekStart, 6)] : [today, addDays(today, 56)];
  const all = occurrences(events, weeklyProgrammes, from, to, now, today);

  const facultyTagged = events.some((e) => e.faculties?.length);
  const faculty = ready ? prefs.faculty : null;
  const keep = (c: EventCategory, id: string, f?: string[]) =>
    (category === "All" || c === category) && (!saved || bookmarks.some((b) => b.id === id)) && (!mine || !f?.length || f.includes(faculty ?? ""));
  const shown = all.filter((o) => keep(o.category, saveItem(o).id, o.faculties));
  const live = events.map((e) => ({ ...e, state: eventState(e, now) })).filter((e) => keep(e.category, `event-${e.slug}`, e.faculties));
  const byDay = new Map<string, Occurrence[]>();
  for (const o of shown) byDay.set(o.day, [...(byDay.get(o.day) ?? []), o]);
  const inUse = categories.filter((c) => events.some((e) => e.category === c) || weeklyProgrammes.some((w) => w.category === c));

  const selected = day && day >= from && day <= to ? day : today >= from && today <= to ? today : (shown[0]?.day ?? first);
  const chosen = byDay.get(selected) ?? [];
  const h = hijri(selected, settings.hijriAdjustment);
  const [ha, hb] = [hijri(from, settings.hijriAdjustment), hijri(to, settings.hijriAdjustment)];
  const range = ha.month === hb.month ? `${ha.monthName} ${ha.year}` : `${ha.monthName} to ${hb.monthName} ${hb.year}`;
  const shift = (n: number) => { setCursor(view === "month" ? monthStart(at, n) : addDays(weekStart, n * 7)); setDay(null); };
  const undated = live.filter((e) => e.state === "unscheduled" || (e.state === "postponed" && !e.startDate));

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="View" className="flex rounded-full bg-sage p-1">
          {VIEWS.map((v) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={cn("min-h-11 flex-1 rounded-full px-4 font-semibold transition-colors sm:px-6", view === v ? "bg-emerald text-white" : "text-emerald hover:bg-white/60")}>{names[v]}</button>)}
        </div>
        <ChipRow label="Filter" className="md:justify-end">
          <Chip on={category === "All"} onClick={() => setCategory("All")}>All</Chip>
          {inUse.map((c) => <Chip key={c} on={category === c} onClick={() => setCategory(category === c ? "All" : c)}><span aria-hidden className={cn("size-2 rounded-full", dot[c] ?? "bg-muted")} />{c}</Chip>)}
          <Chip on={saved} onClick={() => setSaved(!saved)}>Saved</Chip>
          {facultyTagged && faculty && <Chip on={mine} onClick={() => setMine(!mine)}>{faculties.find((f) => f.id === faculty)?.shortName}</Chip>}
        </ChipRow>
      </div>

      {(view === "month" || view === "week") && (
        <>
          <div className="mt-8 flex items-end justify-between gap-4">
            <div aria-live="polite"><h2 className="display text-heading">{view === "month" ? formatMonth(dayToDate(first)) : `${formatParts(dayToDate(from)).day} ${formatParts(dayToDate(from)).month} to ${formatParts(dayToDate(to)).day} ${formatParts(dayToDate(to)).month}`}</h2><p className="mt-1 text-muted">{range}</p></div>
            <div className="flex items-center gap-2">
              {!(today >= from && today <= to) && <Button variant="outline" size="sm" onClick={() => { setCursor(null); setDay(null); }}>Today</Button>}
              <button type="button" className={arrow} aria-label={`Previous ${view}`} onClick={() => shift(-1)}><ChevronLeft aria-hidden className="size-5" /></button>
              <button type="button" className={arrow} aria-label={`Next ${view}`} onClick={() => shift(1)}><ChevronRight aria-hidden className="size-5" /></button>
            </div>
          </div>
        </>
      )}

      {view === "month" && (
        <div className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <div className="grid grid-cols-7 overflow-hidden rounded-[1.25rem] border border-line bg-white text-center">
              {WEEK.map((w) => <div key={w} aria-hidden className="border-b border-line py-2.5 text-xs font-semibold text-muted">{w}</div>)}
              {Array.from({ length: weekdayOf(first) }, (_, i) => <div key={i} className="bg-ivory" />)}
              {Array.from({ length: daysInMonth(first) }, (_, i) => {
                const iso = addDays(first, i);
                const on = iso === selected;
                const items = byDay.get(iso) ?? [];
                const hd = hijri(iso, settings.hijriAdjustment);
                return (
                  <button key={iso} type="button" aria-pressed={on} aria-current={iso === today ? "date" : undefined} onClick={() => setDay(iso)}
                    className={cn("relative flex min-h-[3.9rem] flex-col items-center justify-center gap-0.5 border-t border-line/60 transition-colors sm:min-h-[5.25rem]", on ? "bg-emerald text-white" : iso < today ? "text-muted hover:bg-sage" : "hover:bg-sage")}>
                    <span className="sr-only">{`${formatWeekday(dayToDate(iso))} ${formatDate(dayToDate(iso))}, ${hd.day} ${hd.monthName}, ${items.length ? plural(items.length, "programme") : "nothing planned"}`}</span>
                    <span aria-hidden className={cn("grid size-8 place-items-center rounded-full text-lg font-semibold tabular-nums", iso === today && !on && "bg-gold-light text-emerald-dark")}>{i + 1}</span>
                    <span aria-hidden className={cn("text-[0.6875rem] tabular-nums", on ? "text-gold-light" : hd.day === 1 ? "font-semibold text-laterite" : "text-muted")}>{hd.day}</span>
                    <span className="flex h-1.5 gap-1">{items.slice(0, 3).map((o) => <span key={o.key} className={cn("size-1.5 rounded-full", on ? "bg-gold-light" : (dot[o.category] ?? "bg-muted"))} />)}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-muted">The small number is the Hijri day, calculated. It can differ from the local sighting by a day.</p>
          </div>
          <div aria-live="polite">
            <h3 className="display text-heading">{relativeDay(selected, today)}</h3>
            <p className="text-muted">{formatDate(dayToDate(selected))}, {h.day} {h.monthName} {h.year}</p>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {chosen.length ? chosen.map((o) => <OccurrenceRow key={o.key} o={o} today={today} actions />) : <p className="py-7 text-muted">{saved ? "Nothing you saved falls on this day." : "Nothing is planned for this day."} {shown.find((o) => o.day > selected) && <button type="button" className="font-semibold text-emerald underline underline-offset-4" onClick={() => setDay(shown.find((o) => o.day > selected)!.day)}>Go to the next programme</button>}</p>}
            </div>
          </div>
        </div>
      )}

      {view === "week" && (
        <ol className="mt-6 grid border-b border-line lg:grid-cols-7 lg:gap-3 lg:border-b-0">
          {Array.from({ length: 7 }, (_, i) => {
            const iso = addDays(weekStart, i);
            const items = byDay.get(iso) ?? [];
            const parts = formatParts(dayToDate(iso));
            return (
              <li key={iso} aria-current={iso === today ? "date" : undefined} className={cn("grid grid-cols-[4rem_minmax(0,1fr)] gap-4 border-t border-line py-4 lg:block lg:min-h-64 lg:rounded-2xl lg:border lg:p-4", iso === today ? "lg:border-emerald lg:bg-sage" : "lg:bg-white")}>
                <p><span className="text-sm text-muted">{parts.weekday}</span><span className={cn("display block text-4xl leading-none", iso === today && "text-emerald")}>{parts.day}</span>{iso === today && <span className="text-xs font-semibold text-laterite">Today</span>}</p>
                <div className="space-y-3 lg:mt-5">
                  {items.map((o) => <p key={o.key} className={cn("text-sm", o.state === "past" && "text-muted")}><a href={o.href} className="font-semibold leading-snug hover:text-forest">{o.title}</a><span className="block text-muted">{o.time}</span></p>)}
                  {!items.length && <p className="text-sm text-muted">Nothing planned</p>}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {view === "agenda" && (
        <div className="mt-8">
          <h2 className="sr-only">Agenda, the next eight weeks</h2>
          <p className="text-muted">The next eight weeks.</p>
          {[...byDay].map(([d, items]) => (
            <section key={d} className="mt-5 grid gap-x-10 border-t border-line pt-1 sm:grid-cols-[11rem_minmax(0,1fr)]">
              <h3 className="display sticky top-0 z-[1] bg-white pt-4 text-2xl text-emerald sm:static">{relativeDay(d, today)}</h3>
              <div className="divide-y divide-line">{items.map((o) => <OccurrenceRow key={o.key} o={o} today={today} />)}</div>
            </section>
          ))}
          {!shown.length && <EmptyState title="Nothing matches" body={saved ? "Tap the bookmark on any programme and it will be kept here." : "Try another category, or look at past events."} />}
        </div>
      )}

      {view === "past" && (
        <div className="mt-8 border-b border-line">
          <h2 className="sr-only">Past events</h2>
          {live.filter((e) => e.state === "past").map((e) => <EventCard key={e.slug} event={e} state="past" />)}
          {!live.some((e) => e.state === "past") && <EmptyState className="border-b-0" title="Nothing here yet" body="Finished events will be kept here." />}
        </div>
      )}

      {view !== "past" && (
        <>
          {undated.length > 0 && <section className="mt-16"><h2 className="display text-heading">Waiting for a date</h2><div className="mt-4 border-b border-line">{undated.map((e) => <EventCard key={e.slug} event={e} state={e.state} />)}</div></section>}
          <p className="mt-8 max-w-[62ch] text-sm text-muted">Weekly classes are shown for the next twelve weeks. They can stop for exams, holidays and other programmes, so check before you travel for one.</p>
        </>
      )}
    </div>
  );
}
