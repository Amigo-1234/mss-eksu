/**
 * The only door between pages and content.
 *
 * Functions are async on purpose: replacing a local file with a database or
 * CMS call later changes this module and nothing else.
 */
import { cacheLife } from "next/cache";
import type { Article, EventItem, Surah, SurahMeta } from "@/types/content";
import { articles } from "@/data/news";
import { events } from "@/data/events";
import rawCollections from "@/data/generated/collections.json";
import surahIndex from "@/data/generated/surah-index.json";
import type { Dhikr, Passage, Reminder } from "@/types/content";
import { eventState } from "./dates";

/** Build/refresh time, renewed hourly, so static pages still sort events correctly. */
export async function getNow(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Date().toISOString();
}

const newestFirst = (a: Article, b: Article) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
export async function getArticles() {
  return [...articles].sort(newestFirst);
}
export async function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug) ?? null;
}
export const readingTime = (a: Article) =>
  Math.max(1, Math.round([a.dek, ...a.body].join(" ").split(/\s+/).length / 200));

export async function getEvents(nowISO: string) {
  const now = new Date(nowISO);
  const rank = { upcoming: 0, postponed: 1, unscheduled: 1, cancelled: 2, past: 3 };
  return events
    .map((e): EventItem & { state: ReturnType<typeof eventState> } => ({ ...e, state: eventState(e, now) }))
    .sort((a, b) =>
      rank[a.state] - rank[b.state] ||
      (a.state === "past" ? (b.startDate ?? "").localeCompare(a.startDate ?? "") : (a.startDate ?? "").localeCompare(b.startDate ?? "")));
}
export async function getEvent(slug: string) {
  return events.find((e) => e.slug === slug) ?? null;
}

/** Ties each pause mark to its word, so a line never begins with a mark on its own. No letter is changed. */
const tieMarks = <T,>(data: T): T => JSON.parse(JSON.stringify(data).replace(/ (?=[\u06D6-\u06DC])/g, "\u00A0"));
const collections = tieMarks(rawCollections);

export const surahs = surahIndex as SurahMeta[];
export async function getSurah(n: number): Promise<Surah> {
  return tieMarks((await import(`@/data/generated/quran/${n}.json`)).default as Surah);
}
export const reminders = collections.reminders as Reminder[];
export const adhkar = collections.adhkar as { morning: Dhikr[]; evening: Dhikr[] };
export const duas = collections.duas as Dhikr[];
export const givingVerse = collections.givingVerse as Passage;
export const { heroVerse, memoryLane, basmalah } = collections;
