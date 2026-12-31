import type { Lecture } from "@/types/content";
import collections from "./generated/collections.json";

/** Recitation is streamed only when a visitor presses play. */
export const recitation = { reciter: "Mishary Rashid Alafasy", base: "https://cdn.islamic.network/quran/audio/64/ar.alafasy" };
export const ayahAudio = (globalAyah: number) => `${recitation.base}/${globalAyah}.mp3`;

export const memoryLaneTracks = collections.memoryLane.verses.map((v, i) => ({
  title: `Surah Luqman, verse ${v.n}`,
  src: ayahAudio(collections.memoryLane.firstAyahGlobal + i),
}));

/** Lecture recordings from MSSN EKSU programmes. None have been supplied yet. */
export const lectures: Lecture[] = [];
