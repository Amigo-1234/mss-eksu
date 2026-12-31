import { lowerFirst } from "./utils";
import type { EventItem, WeeklyProgramme } from "@/types/content";
import { addDays, dayToDate, nextWeekday } from "./dates";
import { site } from "@/config/site";

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
const esc = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");

function range(e: EventItem) {
  if (!e.startDate) return null;
  if (!e.startTime) {
    return { allDay: true, start: e.startDate.replace(/-/g, ""), end: addDays(e.endDate ?? e.startDate, 1).replace(/-/g, "") };
  }
  const start = dayToDate(e.startDate, e.startTime);
  const end = e.endTime ? dayToDate(e.endDate ?? e.startDate, e.endTime) : new Date(start.getTime() + 2 * 36e5);
  return { allDay: false, start: stamp(start), end: stamp(end) };
}

export function googleCalendarUrl(e: EventItem) {
  const r = range(e);
  if (!r) return null;
  const q = new URLSearchParams({ action: "TEMPLATE", text: e.title, dates: `${r.start}/${r.end}`, details: e.summary });
  if (e.venue) q.set("location", e.venue);
  return `https://calendar.google.com/calendar/render?${q}`;
}

/** iCalendar file as a data URL, for Apple Calendar, Outlook and Android apps. */
export function icsDataUrl(e: EventItem) {
  const r = range(e);
  if (!r) return null;
  const v = r.allDay ? ";VALUE=DATE" : "";
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MSSN EKSU//Events//EN", "BEGIN:VEVENT",
    `UID:${e.slug}@mssn-eksu`, `DTSTAMP:${stamp(dayToDate(e.startDate!))}`,
    `DTSTART${v}:${r.start}`, `DTEND${v}:${r.end}`,
    `SUMMARY:${esc(e.title)}`, `DESCRIPTION:${esc(e.summary)}`, `LOCATION:${esc(e.venue ?? "To be announced")}`,
    `URL:${site.url}/events/${e.slug}`, "END:VEVENT", "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

/** A repeating entry for a weekly class. Without a published clock time it becomes an all-day note. */
export function weeklyCalendar(w: WeeklyProgramme, today: string) {
  const day = nextWeekday(today, w.weekday);
  const start = w.startTime ? dayToDate(day, w.startTime) : null;
  const dates = start
    ? { v: "", start: stamp(start), end: stamp(new Date(start.getTime() + 90 * 6e4)) }
    : { v: ";VALUE=DATE", start: day.replace(/-/g, ""), end: addDays(day, 1).replace(/-/g, "") };
  const title = w.startTime ? w.title : `${w.title} (${lowerFirst(w.time)})`;
  const details = `${w.body} ${w.note ?? ""}`.trim();
  const q = new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${dates.start}/${dates.end}`, details, location: w.place, recur: "RRULE:FREQ=WEEKLY" });
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MSSN EKSU//Weekly//EN", "BEGIN:VEVENT",
    `UID:weekly-${w.id}@mssn-eksu`, `DTSTAMP:${stamp(dayToDate(today))}`,
    `DTSTART${dates.v}:${dates.start}`, `DTEND${dates.v}:${dates.end}`, "RRULE:FREQ=WEEKLY",
    `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(details)}`, `LOCATION:${esc(w.place)}`, "END:VEVENT", "END:VCALENDAR",
  ];
  return { google: `https://calendar.google.com/calendar/render?${q}`, ics: `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}` };
}
