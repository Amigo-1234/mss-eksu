import type { NavLink, NavSection } from "@/types/content";

/** A destination belongs here only when it is useful today. */
export const primaryNav: NavSection[] = [
  { label: "Home", href: "/" },
  {
    label: "Discover",
    href: "/about",
    intro: "Who we are, where the Society came from and who serves it.",
    children: [
      { label: "About MSSN EKSU", href: "/about", description: "Mission, vision and values" },
      { label: "Our history", href: "/about#history", description: "From Lagos in 1954" },
      { label: "Leadership", href: "/leadership", description: "This session's executives" },
      { label: "Previous administrations", href: "/leadership#archive", description: "The record, by session" },
      { label: "Alumni", href: "/alumni", description: "For those who have graduated" },
      { label: "Contact", href: "/contact", description: "Call, message or write" },
    ],
  },
  {
    label: "Student life",
    href: "/freshers",
    intro: "Everything a Muslim student needs from the first day to the last exam.",
    children: [
      { label: "Freshers' journey", href: "/freshers", description: "New to EKSU? Start here" },
      { label: "Find your community", href: "/community", description: "By faculty and department" },
      { label: "Prayer places", href: "/prayer-locations", description: "Where to pray, on and off campus" },
      { label: "Academic support", href: "/academic-support", description: "Library, tutorials and GPA" },
      { label: "Welfare", href: "/welfare", description: "When things are hard" },
      { label: "Opportunities", href: "/opportunities", description: "Scholarships, training and more" },
      { label: "Ask MSSN", href: "/ask-mssn", description: "Send a question to a person" },
      { label: "My MSSN", href: "/my-mssn", description: "Your own page, on this device" },
    ],
  },
  {
    label: "Programmes",
    href: "/programmes",
    intro: "What happens through the session, and how to be part of it.",
    children: [
      { label: "Calendar", href: "/events", description: "Month, week and agenda" },
      { label: "Every week", href: "/programmes#week", description: "Usrah and Ta'leem" },
      { label: "Da'wah Weekend", href: "/dawah-weekend", description: "2026/2027: Didactic Perspicacity" },
      { label: "Sisters", href: "/sisters", description: "Sisters' Circle and more" },
      { label: "Ramadan", href: "/ramadan", description: "Prepare, fast and read" },
      { label: "Past events", href: "/events?view=past", description: "What we have done this session" },
    ],
  },
  {
    label: "Learn",
    href: "/resources",
    intro: "For worship and study, on any phone and a slow connection.",
    children: [
      { label: "Learning centre", href: "/resources", description: "Subjects and guided paths" },
      { label: "Qur'an", href: "/resources/quran", description: "All 114 surahs with translation" },
      { label: "Adhkar and du'as", href: "/resources/adhkar", description: "Morning, evening and daily" },
      { label: "Arabic letters", href: "/resources/arabic", description: "Start from nothing" },
      { label: "Verses and hadith", href: "/resources/reminders", description: "Short readings with sources" },
      { label: "Lectures and audio", href: "/resources/lectures", description: "Listen at your own pace" },
      { label: "Prayer times", href: "/prayer-times", description: "Ado-Ekiti, today and all month" },
      { label: "Study library", href: "/academic-support#library", description: "Journals and free textbooks" },
    ],
  },
  {
    label: "News & media",
    href: "/news",
    intro: "Stories, announcements and photographs from the community.",
    children: [
      { label: "News and articles", href: "/news", description: "Search everything we publish" },
      { label: "Friday Letters", href: "/news/friday-letters", description: "What the series will be" },
      { label: "Newsletter", href: "/news#newsletter", description: "How you will be able to follow" },
      { label: "Gallery", href: "/gallery", description: "Photographs and flyers" },
    ],
  },
  {
    label: "Support us",
    href: "/donate",
    intro: "Give time, skill or money. Each one keeps a student going.",
    children: [
      { label: "Donate", href: "/donate", description: "How giving will work" },
      { label: "Volunteer", href: "/programmes#volunteer", description: "Offer a skill" },
      { label: "Sponsor", href: "/contact?topic=sponsor", description: "Back a programme or a student" },
      { label: "Alumni", href: "/alumni", description: "Mentor someone in your field" },
    ],
  },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "The Society",
    links: [
      { label: "About us", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Alumni", href: "/alumni" },
      { label: "News", href: "/news" },
      { label: "Gallery", href: "/gallery" },
      { label: "Common questions", href: "/faq" },
    ],
  },
  {
    title: "For students",
    links: [
      { label: "Freshers' journey", href: "/freshers" },
      { label: "Find your community", href: "/community" },
      { label: "Prayer times", href: "/prayer-times" },
      { label: "Prayer places", href: "/prayer-locations" },
      { label: "Academic support", href: "/academic-support" },
      { label: "Welfare", href: "/welfare" },
    ],
  },
  {
    title: "Take part",
    links: [
      { label: "Calendar", href: "/events" },
      { label: "Da'wah Weekend", href: "/dawah-weekend" },
      { label: "Sisters", href: "/sisters" },
      { label: "Opportunities", href: "/opportunities" },
      { label: "Feedback", href: "/feedback" },
      { label: "Support us", href: "/donate" },
    ],
  },
];
