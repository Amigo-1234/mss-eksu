import type { Verification, WeeklyProgramme } from "@/types/content";

export const FLYERS: Verification = { status: "published", source: "Flyers on the MSSN EKSU Facebook page, November and December 2026" };

export const places = {
  miniMasjid: { name: "Mini Masjid", directions: "Opposite the Engineering lecture theatre, beside the new ICT building." },
  centralMosque: { name: "EKSU Central Mosque", directions: "Used for some larger classes. Ask us for directions." },
};

/** What repeats every week. Days, times and places are copied from the flyers. */
export const weeklyProgrammes: WeeklyProgramme[] = [
  { id: "usrah", weekday: 0, day: "Sunday", title: "Usrah Class", category: "Lectures", time: "9:30 am", startTime: "09:30", place: places.miniMasjid.name, placeId: "mini-masjid", body: "One topic, one teacher and time for questions.", note: "Some weeks meet at the Central Mosque.", href: "/programmes#week" },
  { id: "sisters-circle", weekday: 4, day: "Thursday", title: "Sisters' Circle", category: "Sisters", time: "Right after Zuhr", startTime: null, place: places.miniMasjid.name, placeId: "mini-masjid", body: "A safe space for Muslim sisters to learn, share and ask questions.", note: "Sisters only.", href: "/sisters" },
];

export const taleemSubjects = [
  { name: "Tawheed", meaning: "The oneness of Allah" },
  { name: "Seerah", meaning: "The life of the Prophet" },
  { name: "Adab", meaning: "Islamic manners" },
  { name: "Fiqh", meaning: "Islamic rulings" },
  { name: "Tafseer", meaning: "Understanding the Qur'an" },
];
