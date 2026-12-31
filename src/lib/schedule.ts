import type { EventCategory, EventItem, EventState, WeeklyProgramme } from "@/types/content";
import { addDays, eventState, formatEventTime, weekdayOf } from "./dates";

/** One thing on one day: a dated event, or one meeting of a weekly class. */
export interface Occurrence {
  key: string;
  day: string;
  title: string;
  time: string;
  sort: string;
  place: string | null;
  category: EventCategory;
  href: string;
  state: EventState;
  faculties?: string[];
  event?: EventItem;
  weekly?: WeeklyProgramme;
}

/** Weekly classes are only projected this far ahead: exams and holidays move them. */
export const WEEKLY_HORIZON = 84;

export function occurrences(events: EventItem[], weekly: WeeklyProgramme[], from: string, to: string, now: Date, today: string): Occurrence[] {
  const out: Occurrence[] = [];
  for (const e of events) {
    if (!e.startDate) continue;
    const end = e.endDate ?? e.startDate;
    const state = eventState(e, now);
    for (let day = e.startDate < from ? from : e.startDate; day <= end && day <= to; day = addDays(day, 1))
      out.push({ key: `${e.slug}-${day}`, day, title: e.title, time: formatEventTime(e), sort: e.startTime ?? "00:00", place: e.venue, category: e.category, href: `/events/${e.slug}`, state: day < today ? "past" : state, faculties: e.faculties, event: e });
  }
  const last = addDays(today, WEEKLY_HORIZON);
  for (const w of weekly) {
    const start = from < today ? today : from;
    for (let day = addDays(start, (w.weekday - weekdayOf(start) + 7) % 7); day <= to && day <= last; day = addDays(day, 7)) {
      // A dated class for the same day replaces the general entry.
      if (events.some((e) => e.startDate === day && e.title.startsWith(w.title))) continue;
      out.push({ key: `${w.id}-${day}`, day, title: w.title, time: w.time, sort: w.startTime ?? "13:00", place: w.place, category: w.category, href: w.href, state: "upcoming", weekly: w });
    }
  }
  return out.sort((a, b) => a.day.localeCompare(b.day) || a.sort.localeCompare(b.sort));
}
