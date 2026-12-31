import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from "adhan";
import { prayerConfig, type PrayerSettings } from "@/config/prayer";
import { addDays, lagosDay } from "./dates";

export const PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
export type PrayerId = (typeof PRAYERS)[number];
export const prayerNames: Record<PrayerId, string> = { fajr: "Fajr", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" };
export type DayTimes = Record<PrayerId | "sunrise", Date>;

const coordinates = new Coordinates(prayerConfig.location.latitude, prayerConfig.location.longitude);

/** Prayer times for a Lagos calendar day (YYYY-MM-DD). */
export function dayTimes(iso: string, settings: PrayerSettings): DayTimes {
  const params = CalculationMethod[settings.method]();
  params.madhab = settings.asr === "hanafi" ? Madhab.Hanafi : Madhab.Shafi;
  const [y, m, d] = iso.split("-").map(Number);
  // adhan reads the local calendar fields of this Date, so build it from the Lagos day.
  const t = new PrayerTimes(coordinates, new Date(y, m - 1, d), params);
  return { fajr: t.fajr, sunrise: t.sunrise, dhuhr: t.dhuhr, asr: t.asr, maghrib: t.maghrib, isha: t.isha };
}

export interface PrayerNow {
  today: DayTimes;
  /** The prayer whose time has most recently begun, if any today. */
  current: PrayerId | null;
  next: { id: PrayerId; at: Date; tomorrow: boolean };
}
export function prayerNow(now: Date, settings: PrayerSettings): PrayerNow {
  const iso = lagosDay(now);
  const today = dayTimes(iso, settings);
  const nextId = PRAYERS.find((p) => today[p] > now);
  const passed = PRAYERS.filter((p) => today[p] <= now);
  let current: PrayerId | null = passed.at(-1) ?? null;
  // Fajr time ends at sunrise.
  if (current === "fajr" && now >= today.sunrise) current = null;
  return {
    today,
    current,
    next: nextId
      ? { id: nextId, at: today[nextId], tomorrow: false }
      : { id: "fajr", at: dayTimes(addDays(iso, 1), settings).fajr, tomorrow: true },
  };
}
export function countdown(to: Date, now: Date) {
  const s = Math.max(0, Math.ceil((to.getTime() - now.getTime()) / 1000));
  return { h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
