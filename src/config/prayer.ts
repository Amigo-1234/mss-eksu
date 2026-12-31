/** Prayer calculation settings. All values can be changed without touching the UI. */
export const calculationMethods = {
  MuslimWorldLeague: "Muslim World League",
  Egyptian: "Egyptian General Authority",
  UmmAlQura: "Umm al-Qura, Makkah",
  Karachi: "University of Islamic Sciences, Karachi",
  NorthAmerica: "ISNA",
} as const;
export type MethodId = keyof typeof calculationMethods;

export interface PrayerSettings {
  method: MethodId;
  /** "standard" is the Maliki, Shafi'i and Hanbali Asr; "hanafi" is later. */
  asr: "standard" | "hanafi";
  /** Days to add to the calculated Hijri date to match local moon sighting. */
  hijriAdjustment: number;
}

export const prayerConfig = {
  location: { name: "Ado-Ekiti", latitude: 7.6211, longitude: 5.2214 },
  defaults: { method: "MuslimWorldLeague", asr: "standard", hijriAdjustment: 0 } satisfies PrayerSettings as PrayerSettings,
  /** Official congregational times. Leave null until the organisation supplies them. */
  congregation: null as null | { effectiveFrom: string; times: Record<string, string>; jumuah: string },
};
