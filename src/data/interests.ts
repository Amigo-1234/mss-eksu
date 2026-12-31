import type { SavedKind } from "@/hooks/use-bookmarks";

export interface Interest { id: string; label: string; hint: string; href: string; linkLabel: string; kind?: SavedKind }
/** Each interest leads somewhere real. `sports` waits for the sports pages in later/. */
export const interests: Interest[] = [
  { id: "quran", label: "Qur'an", hint: "Read, listen or memorise", href: "/resources/paths/short-surahs", linkLabel: "Memorise ten short surahs" },
  { id: "knowledge", label: "Islamic knowledge", hint: "Classes and readings", href: "/programmes#week", linkLabel: "Usrah Class, every Sunday" },
  { id: "arabic", label: "Arabic", hint: "From the first letter", href: "/resources/arabic", linkLabel: "Learn the Arabic letters" },
  { id: "academics", label: "Academics", hint: "Grades and study help", href: "/academic-support", linkLabel: "Academic support" },
  { id: "technology", label: "Technology", hint: "Digital skills", href: "/opportunities", linkLabel: "Free tech skills training" },
  { id: "leadership", label: "Leadership", hint: "Serve and grow", href: "/leadership", linkLabel: "Meet those who serve" },
  { id: "volunteering", label: "Volunteering", hint: "Lend a hand", href: "/programmes#volunteer", linkLabel: "Offer your time" },
  { id: "sports", label: "Sports", hint: "Tell us what you play", href: "/contact?topic=general", linkLabel: "Tell us what you play" },
  { id: "service", label: "Community service", hint: "Outreach beyond campus", href: "/programmes#service", linkLabel: "Service and outreach" },
];
