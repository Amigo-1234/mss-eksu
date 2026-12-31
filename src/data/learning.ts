import type { LearningPath, LearningSubject } from "@/types/content";
import { taleemSubjects } from "./weekly";

const surah = (n: number, title: string, detail: string, verse?: number) => ({ id: `s${n}${verse ? `-${verse}` : ""}`, title, detail, href: `/resources/quran/${n}${verse ? `#ayah-${verse}` : ""}` });

/** Built only from texts already on this website. Lesson notes need a qualified teacher first. */
export const learningPaths: LearningPath[] = [
  {
    slug: "short-surahs", title: "Short surahs for your prayer", subject: "Tahfiz", effort: "10 short surahs, one at a time",
    summary: "Start with al-Fatihah, then work back from the end of the Qur'an. Listen, repeat, and move on when it is firm.",
    steps: [
      surah(1, "Al-Fatihah", "7 verses, read in every rak'ah"), surah(114, "An-Nas", "6 verses"), surah(113, "Al-Falaq", "5 verses"), surah(112, "Al-Ikhlas", "4 verses"), surah(111, "Al-Masad", "5 verses"),
      surah(110, "An-Nasr", "3 verses"), surah(109, "Al-Kafirun", "6 verses"), surah(108, "Al-Kawthar", "3 verses"), surah(107, "Al-Ma'un", "7 verses"), surah(103, "Al-'Asr", "3 verses"),
    ],
  },
  {
    slug: "luqman", title: "The advice of Luqman", subject: "Qur'an", effort: "7 verses, about a week",
    summary: "Surah Luqman 13 to 19, the memory verses of Da'wah Weekend 2026/2027. One verse a day.",
    steps: [13, 14, 15, 16, 17, 18, 19].map((v) => surah(31, `Verse ${v}`, `Surah Luqman 31:${v}`, v)),
  },
  {
    slug: "arabic-letters", title: "Read the Arabic letters", subject: "Arabic", effort: "4 parts, 15 minutes each",
    summary: "The 28 letters, how they join, the short vowels and a practice round. For anyone starting from nothing.",
    steps: [
      { id: "letters", title: "Meet the 28 letters", detail: "Names and sounds", href: "/resources/arabic#letters" },
      { id: "joining", title: "See how they join", detail: "Start, middle and end of a word", href: "/resources/arabic#joining" },
      { id: "vowels", title: "Add the short vowels", detail: "Fathah, kasrah, dammah and sukun", href: "/resources/arabic#vowels" },
      { id: "practice", title: "Test yourself", detail: "Ten letters, no score kept", href: "/resources/arabic#practice" },
    ],
  },
  {
    slug: "daily-remembrance", title: "A day of remembrance", subject: "Adhkar", effort: "A few minutes, twice a day",
    summary: "Morning and evening adhkar, a du'a for knowledge, and one verse to carry through the day.",
    steps: [
      { id: "morning", title: "Morning adhkar", detail: "After Fajr", href: "/resources/adhkar?set=morning" },
      { id: "evening", title: "Evening adhkar", detail: "After Asr", href: "/resources/adhkar?set=evening" },
      { id: "duas", title: "Choose one du'a to learn", detail: "Mostly from the Qur'an", href: "/resources/adhkar?set=duas" },
      { id: "reminder", title: "Read one reminder", detail: "A verse or a hadith, with its source", href: "/resources/reminders" },
    ],
  },
  {
    slug: "character", title: "Manners in seven verses", subject: "Character", effort: "7 readings, five minutes each",
    summary: "Verses on speech, respect and suspicion from Surah al-Hujurat, in Pickthall's translation.",
    steps: [6, 9, 10, 11, 12, 13, 15].map((v) => surah(49, `Surah al-Hujurat, verse ${v}`, `49:${v}`, v)),
  },
];

export interface Subject { name: LearningSubject; meaning: string; now: string; href: string | null; linkLabel?: string }
const taught = (name: string) => taleemSubjects.some((t) => t.name === name);
const CLASS = "Taught in Coordinated Ta'leem. The timetable is not published yet.";
/** What each subject offers today, stated plainly. */
export const subjects: Subject[] = [
  { name: "Qur'an", meaning: "Reading and reflection", now: "All 114 surahs with translation and recitation.", href: "/resources/quran", linkLabel: "Open the Qur'an" },
  { name: "Tahfiz", meaning: "Memorisation", now: "A path through ten short surahs.", href: "/resources/paths/short-surahs", linkLabel: "Start the path" },
  { name: "Arabic", meaning: "The language of the Qur'an", now: "Letters, joining and short vowels for beginners.", href: "/resources/arabic", linkLabel: "Learn the letters" },
  { name: "Tajweed", meaning: "Reciting correctly", now: "Learn this one with a teacher who can hear you. Listen to a reciter in the meantime.", href: "/contact?topic=classes", linkLabel: "Ask about a class" },
  { name: "Hadith", meaning: "The words of the Prophet", now: "A small set of short hadith, each with its source.", href: "/resources/reminders?show=hadith", linkLabel: "Read them" },
  { name: "Adhkar", meaning: "Daily remembrance", now: "Morning, evening and everyday du'as with counters.", href: "/resources/adhkar", linkLabel: "Open adhkar" },
  { name: "Character", meaning: "Manners and conduct", now: "Seven readings from Surah al-Hujurat.", href: "/resources/paths/character", linkLabel: "Start the path" },
  { name: "Seerah", meaning: "The life of the Prophet", now: taught("Seerah") ? CLASS : "", href: "/programmes#week", linkLabel: "About Ta'leem" },
  { name: "Fiqh", meaning: "Rulings of worship and life", now: `${CLASS} For a ruling, ask a scholar.`, href: "/programmes#week", linkLabel: "About Ta'leem" },
];
