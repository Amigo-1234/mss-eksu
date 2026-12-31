import type { EventItem, EventState } from "@/types/content";

const TZ = "Africa/Lagos";
/** West Africa Time is UTC+1 all year, with no daylight saving. */
const OFFSET = "+01:00";

const cache = new Map<string, Intl.DateTimeFormat>();
const fmt = (locale: string, o: Intl.DateTimeFormatOptions) => {
  const key = locale + JSON.stringify(o);
  let f = cache.get(key);
  if (!f) cache.set(key, (f = new Intl.DateTimeFormat(locale, { timeZone: TZ, ...o })));
  return f;
};

/** YYYY-MM-DD in Lagos. */
export const lagosDay = (d: Date) => fmt("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
export const dayToDate = (iso: string, time = "12:00") => new Date(`${iso}T${time}:00${OFFSET}`);
export const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

export const formatDate = (d: Date) => fmt("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
export const formatWeekday = (d: Date) => fmt("en-GB", { weekday: "long" }).format(d);
export const formatMonth = (d: Date) => fmt("en-GB", { month: "long", year: "numeric" }).format(d);
export const formatParts = (d: Date) => ({
  day: fmt("en-GB", { day: "numeric" }).format(d),
  month: fmt("en-GB", { month: "short" }).format(d),
  weekday: fmt("en-GB", { weekday: "short" }).format(d),
  year: fmt("en-GB", { year: "numeric" }).format(d),
});
export const formatTime = (d: Date) => fmt("en-US", { hour: "numeric", minute: "2-digit" }).format(d);

/* ----------------------------------------------------------------- Hijri */
export const HIJRI_MONTHS = [
  "Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Ula", "Jumada al-Akhirah",
  "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qa'dah", "Dhu al-Hijjah",
];
export function hijri(iso: string, adjustment = 0) {
  const parts = fmt("en-US-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" })
    .formatToParts(dayToDate(addDays(iso, adjustment)));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value.replace(/\D/g, ""));
  const month = get("month");
  return { day: get("day"), month, year: get("year"), monthName: HIJRI_MONTHS[month - 1] };
}

/* ---------------------------------------------------------------- Events */
export function eventState(e: Pick<EventItem, "startDate" | "endDate" | "endTime" | "status">, now: Date): EventState {
  if (!e.startDate) return e.status ?? "unscheduled";
  const last = e.endDate ?? e.startDate;
  const over = e.endTime ? dayToDate(last, e.endTime) < now : last < lagosDay(now);
  return over ? "past" : (e.status ?? "upcoming");
}
export function formatEventTime(e: EventItem) {
  if (e.endDate) return `Until ${formatDate(dayToDate(e.endDate))}`;
  if (!e.startDate || !e.startTime) return "Time to be announced";
  const start = formatTime(dayToDate(e.startDate, e.startTime));
  return e.endTime ? `${start} to ${formatTime(dayToDate(e.startDate, e.endTime))}` : start;
}

/** Weekday of a calendar day, 0 for Sunday. */
export const weekdayOf = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay();
/** The next date, today included, that falls on a weekday. */
export const nextWeekday = (from: string, weekday: number) => addDays(from, (weekday - weekdayOf(from) + 7) % 7);
export const monthStart = (iso: string, offset = 0) => {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + offset, 1, 12)).toISOString().slice(0, 10);
};
export const daysInMonth = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
};
/** "Today", "Tomorrow", or the weekday and date. */
export function relativeDay(iso: string, today: string) {
  if (iso === today) return "Today";
  if (iso === addDays(today, 1)) return "Tomorrow";
  const p = formatParts(dayToDate(iso));
  return `${formatWeekday(dayToDate(iso))}, ${p.day} ${p.month}`;
}
