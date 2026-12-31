import { lowerFirst } from "./utils";
import type { SearchEntry } from "@/types/content";
import { primaryNav } from "@/config/navigation";
import { academicResources } from "@/data/academic-resources";
import { events } from "@/data/events";
import { faculties } from "@/data/faculties";
import { learningPaths, subjects } from "@/data/learning";
import { prayerLocations } from "@/data/locations";
import { articles } from "@/data/news";
import { opportunities } from "@/data/opportunities";
import { weeklyProgrammes } from "@/data/weekly";
import { surahs } from "./content";
import { dayToDate, formatDate } from "./dates";

/** Words people type that do not appear in our own labels. */
const WORDS: Record<string, string> = {
  "/prayer-times": "salah salat solat namaz fajr subhi zuhr dhuhr asr maghrib isha timetable qibla",
  "/prayer-locations": "mosque masjid musalla jumuah friday where to pray near me ablution",
  "/freshers": "new student 100 level admission orientation fresher jambite",
  "/community": "department faculty whatsapp group course rep coordinator",
  "/academic-support": "tutorial past questions exam reading timetable study group cgpa gpa lecture notes",
  "/academic-support#library": "journal textbook pdf book research project",
  "/welfare": "help money food hostel sick counselling hardship",
  "/ask-mssn": "question enquiry fatwa imam",
  "/contact": "phone number email whatsapp address",
  "/donate": "sadaqah zakat give account number donation campaign",
  "/opportunities": "scholarship internship bursary loan job competition siwes",
  "/my-mssn": "saved bookmarks profile account my page",
  "/resources/quran": "koran recitation surah juz",
  "/resources/adhkar": "dua dhikr zikr azkar supplication morning evening",
  "/ramadan": "fasting suhoor sahur iftar tarawih eid",
  "/sisters": "women hijab ameerah female",
  "/leadership": "executives exco ameer president",
  "/resources/arabic": "alphabet alif ba hija",
  "/events": "calendar programme date when",
  "/alumni": "graduate mentor old members",
};

export function searchIndex(): SearchEntry[] {
  const seen = new Set<string>();
  const pages = [
    ...primaryNav.flatMap((s) => (s.children ?? [s]).map((c): SearchEntry => ({ title: c.label, detail: c.description ?? "The front page", href: c.href, kind: ["Student life", "Learn"].includes(s.label) ? "Service" : "Page", words: `${WORDS[c.href] ?? ""} ${s.label}` }))),
    { title: "Common questions", detail: "Quick answers about MSSN EKSU", href: "/faq", kind: "Page" as const, words: "faq help" },
    { title: "Feedback", detail: "Suggestions and complaints", href: "/feedback", kind: "Service" as const, words: "suggestion complaint report" },
    { title: "GPA calculator", detail: "Work out your grade point average", href: "/academic-support#gpa", kind: "Service" as const, words: "cgpa grade result calculate" },
    { title: "Saved items", detail: "Everything you have kept", href: "/resources/bookmarks", kind: "Page" as const, words: "bookmarks saved" },
    { title: "Privacy", detail: "What this website keeps, and where", href: "/privacy", kind: "Page" as const, words: "data cookies" },
  ].filter((e) => !seen.has(e.href) && seen.add(e.href));
  return [
    ...pages,
    ...weeklyProgrammes.map((w): SearchEntry => ({ title: w.title, detail: `Every ${w.day}, ${lowerFirst(w.time)}`, href: w.href, kind: "Programme", words: `${w.category} ${w.place} weekly class` })),
    ...events.map((e): SearchEntry => ({ title: e.title, detail: e.startDate ? formatDate(dayToDate(e.startDate)) : "Date to be announced", href: `/events/${e.slug}`, kind: "Programme", words: `${e.category} ${e.summary}` })),
    ...articles.map((a): SearchEntry => ({ title: a.title, detail: a.dek, href: `/news/${a.slug}`, kind: "Article", words: a.category })),
    ...prayerLocations.map((p): SearchEntry => ({ title: p.name, detail: p.area, href: `/prayer-locations#${p.id}`, kind: "Community", words: "mosque masjid prayer place" })),
    ...faculties.flatMap((f): SearchEntry[] => [
      { title: f.name, detail: `${f.departments.length} departments`, href: `/community?faculty=${f.id}`, kind: "Community" },
      ...f.departments.map((d): SearchEntry => ({ title: d.name, detail: f.name, href: `/community?faculty=${f.id}&department=${d.id}`, kind: "Community", words: "department" })),
    ]),
    ...learningPaths.map((p): SearchEntry => ({ title: p.title, detail: p.effort, href: `/resources/paths/${p.slug}`, kind: "Resource", words: p.subject })),
    ...subjects.filter((s) => s.href).map((s): SearchEntry => ({ title: s.name, detail: s.meaning, href: "/resources#subjects", kind: "Resource" })).filter((s) => !["Qur'an", "Arabic", "Adhkar"].includes(s.title)),
    ...academicResources.map((r): SearchEntry => ({ title: r.title, detail: r.type, href: `/academic-support?q=${encodeURIComponent(r.title)}#library`, kind: "Resource", words: r.summary })),
    ...opportunities.map((o): SearchEntry => ({ title: o.title, detail: o.type, href: `/opportunities#${o.id}`, kind: "Opportunity", words: `${o.provider} ${o.summary}` })),
    ...surahs.map((s): SearchEntry => ({ title: `Surah ${s.name}`, detail: `${s.meaning}, ${s.count} verses`, href: `/resources/quran/${s.number}`, kind: "Qur'an", words: `${s.number}` })),
  ];
}
