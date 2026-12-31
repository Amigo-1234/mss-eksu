/**
 * Content contracts.
 *
 * Every page reads these shapes through `src/lib/content.ts`. A future CMS or
 * API only has to return the same shapes; no component needs to change.
 */

export type VerificationStatus =
  /** Confirmed in writing by the MSSN EKSU executives. */
  | "confirmed"
  /** Found on a public MSSN EKSU or partner source, not yet re-confirmed. */
  | "published"
  /** Supplied for this proposal; must be confirmed before launch. */
  | "unconfirmed";

export interface Verification {
  status: VerificationStatus;
  source: string;
  note?: string;
}

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  credit?: string;
  creditHref?: string;
  license?: string;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}
export interface NavSection extends NavLink {
  children?: NavLink[];
  /** Short line shown beside the links in the expanded panel. */
  intro?: string;
}

export interface Announcement {
  id: string;
  message: string;
  shortMessage: string;
  href: string;
  cta: string;
  tone: "campaign" | "general";
  dismissible: boolean;
}

/* ---------------------------------------------------------------- Events */
export type EventCategory =
  | "Da'wah"
  | "Lectures"
  | "Academic"
  | "Sisters"
  | "Ramadan"
  | "Freshers"
  | "Outreach";

export type RegistrationState =
  | { kind: "none" }
  /** Registration exists, but its official link has not been supplied. */
  | { kind: "contact" }
  /** Another organisation handles it. */
  | { kind: "organiser" }
  | { kind: "pending"; note: string }
  | { kind: "open"; href: string; closesAt?: string }
  | { kind: "closed" };

export interface EventItem {
  slug: string;
  title: string;
  category: EventCategory;
  summary: string;
  body: string[];
  /** ISO date (YYYY-MM-DD) in Africa/Lagos; null until announced. */
  startDate: string | null;
  endDate?: string | null;
  /** 24h HH:mm in Africa/Lagos; null means time not announced. */
  startTime?: string | null;
  endTime?: string | null;
  venue: string | null;
  image?: ImageAsset;
  registration: RegistrationState;
  featured?: boolean;
  /** Set only when the organisers change the plan. */
  status?: "postponed" | "cancelled";
  /** Faculty ids. Leave out when it is for everyone. */
  faculties?: string[];
  externalHref?: string;
  externalLabel?: string;
  verification: Verification;
}
/** Worked out from the date and `status`. A finished event is always "past". */
export type EventState = "upcoming" | "past" | "unscheduled" | "postponed" | "cancelled";

/** Something that repeats on the same weekday. */
export interface WeeklyProgramme {
  id: string;
  /** 0 is Sunday. */
  weekday: number;
  day: string;
  title: string;
  category: EventCategory;
  /** As announced, for example "Right after Zuhr". */
  time: string;
  /** 24h HH:mm when an exact time is published. */
  startTime: string | null;
  place: string;
  placeId?: string;
  body: string;
  note?: string;
  href: string;
}

/* ------------------------------------------------------------------ News */
export type NewsCategory = "Campaigns" | "Community" | "Academics" | "Announcements" | "Reflections" | "Event reports" | "Statements" | "Press releases" | "Friday Letters";
export interface Article {
  slug: string;
  title: string;
  dek: string;
  category: NewsCategory;
  /** ISO datetime, or null when the original publication date is unknown. */
  publishedAt: string | null;
  author: string;
  image?: ImageAsset;
  body: string[];
  /** Optional quotation set in Arabic type inside the article. */
  quotation?: { arabic: string; translation: string; reference: string };
  sourceHref?: string;
  sourceLabel?: string;
  featured?: boolean;
  verification: Verification;
}

/* --------------------------------------------------------------- Gallery */
export interface GalleryPhoto extends ImageAsset {
  id: string;
  album: string;
  takenOn: string | null;
}

/* ------------------------------------------------------------- Community */
export interface ExecutiveRole {
  role: string;
  responsibilities: string;
  name: string | null;
  photo: ImageAsset | null;
}
export interface Administration {
  session: string;
  current: boolean;
  members: ExecutiveRole[];
  /** Everything below is optional: publish only what has a record behind it. */
  staffAdvisers?: string[];
  committees?: { name: string; chair?: string; members?: string[] }[];
  projects?: string[];
  achievements?: string[];
  reports?: { title: string; href: string }[];
}
export interface Milestone {
  date: string;
  title: string;
  body: string;
  verification: Verification;
}
export interface FaqItem {
  question: string;
  answer: string;
  href?: string;
  linkLabel?: string;
}

/* ------------------------------------------------------------- Donations */
export interface BankAccount {
  bank: string;
  accountName: string;
  accountNumber: string;
  verification: Verification;
}
export interface DonationCampaign {
  id: string;
  title: string;
  purpose: string;
  /** Published budget. Never a figure for money received. */
  budget: number | null;
  suggestedAmounts: number[];
  minimum: number | null;
  href?: string;
}

/* -------------------------------------------------------------- Islamic */
export interface Passage {
  kind: "quran" | "hadith";
  arabic: string;
  translation: string;
  reference: string;
  source: string;
  translator: string;
  href: string;
}
export interface Reminder extends Passage {
  id: string;
}
export interface Dhikr extends Passage {
  id: string;
  title: string;
  repeat: number;
  note?: string;
}
export interface Ayah {
  n: number;
  ar: string;
  en: string;
}
export interface SurahMeta {
  number: number;
  arabicName: string;
  name: string;
  meaning: string;
  revelation: "Makkan" | "Madinan";
  firstAyah: number;
  count: number;
}
export interface Surah extends Omit<SurahMeta, "count"> {
  ayahs: Ayah[];
}
export interface AudioTrack {
  title: string;
  src: string;
}
export interface Lecture {
  id: string;
  title: string;
  speaker: string;
  format: "audio" | "video";
  tracks: AudioTrack[];
  recordedOn: string | null;
  verification: Verification;
}

/* ------------------------------------------------------------- Academic */
export interface Department {
  id: string;
  name: string;
  /** Length of the programme, where the university states it. */
  years: number;
}
export interface Faculty {
  id: string;
  name: string;
  shortName: string;
  website: string;
  departments: Department[];
}
export type AcademicLevel = 100 | 200 | 300 | 400 | 500 | 600;

export type AcademicResourceType = "Journals" | "Books" | "Courses" | "Library" | "Student service" | "Past questions" | "Lecture notes";
export interface AcademicResource {
  id: string;
  title: string;
  summary: string;
  type: AcademicResourceType;
  href: string;
  /** What a student needs before it opens, such as the campus network. */
  access: string;
  /** Leave empty when it serves every faculty. */
  faculties?: string[];
  departments?: string[];
  levels?: AcademicLevel[];
  semester?: "First" | "Second";
  courseCode?: string;
  source: string;
}
export interface TutorialSession {
  id: string;
  courseCode: string;
  title: string;
  tutor: string;
  date: string;
  startTime: string;
  venue: string;
  departments?: string[];
  verification: Verification;
}

/* ------------------------------------------------------------ Community */
export interface Representative {
  name: string;
  role: string;
  departmentId?: string;
  facultyId: string;
  level?: AcademicLevel;
  /** Only a contact the person has agreed to publish. */
  contactHref?: string;
  verification: Verification;
}
export interface CommunityLink {
  label: string;
  kind: "whatsapp" | "telegram" | "email" | "website";
  href: string;
  verification: Verification;
}
export interface Community {
  facultyId: string;
  departmentId?: string;
  representatives: Representative[];
  links: CommunityLink[];
}

/* ---------------------------------------------------------- Prayer places */
export type PlaceArea = "On campus" | "In town";
export interface PrayerLocation {
  id: string;
  name: string;
  area: PlaceArea;
  directions: string;
  /** Null until someone has recorded the real position. Never estimate. */
  coordinates: { latitude: number; longitude: number; source: string } | null;
  photo?: ImageAsset;
  uses: string[];
  congregation: { effectiveFrom: string; times: Record<string, string> } | null;
  jumuah: { time: string; language?: string } | null;
  ablution: string | null;
  sisters: string | null;
  access: string | null;
  lastChecked: string;
  verification: Verification;
}

/* --------------------------------------------------------- Opportunities */
export type OpportunityType = "Scholarships" | "Student finance" | "Internships" | "Fellowships" | "Competitions" | "Workshops" | "Training" | "Volunteering" | "Entrepreneurship" | "Mentorship" | "Sponsorship";
export interface Opportunity {
  id: string;
  title: string;
  provider: string;
  type: OpportunityType;
  summary: string;
  eligibility: string;
  requirements?: string[];
  /** ISO date, or null when the provider has not given one we could check. */
  closesOn: string | null;
  dateNote?: string;
  href: string;
  linkLabel: string;
  lastChecked: string;
  source: string;
}

/* -------------------------------------------------------------- Learning */
export type LearningSubject = "Qur'an" | "Arabic" | "Tajweed" | "Tahfiz" | "Hadith" | "Seerah" | "Fiqh" | "Adhkar" | "Character";
export interface LearningStep {
  id: string;
  title: string;
  detail: string;
  href: string;
}
export interface LearningPath {
  slug: string;
  title: string;
  subject: LearningSubject;
  summary: string;
  effort: string;
  steps: LearningStep[];
}

/* --------------------------------------------------------------- Ramadan */
export interface RamadanProgramme {
  /** Turn on only after MSSN EKSU has announced the month. */
  announced: boolean;
  hijriYear: number;
  startDate: string | null;
  tafsir: { when: string; where: string; teacher: string } | null;
  iftar: { when: string; where: string; howToJoin: string } | null;
  itikaf: { where: string; howToRegister: string } | null;
  eid: { date: string; time: string; venue: string } | null;
  donationCampaignId: string | null;
}

/* ---------------------------------------------------------------- Search */
export type SearchKind = "Page" | "Programme" | "Service" | "Article" | "Resource" | "Community" | "Opportunity" | "Qur'an";
export interface SearchEntry {
  title: string;
  detail: string;
  href: string;
  kind: SearchKind;
  /** Extra words people might type. */
  words?: string;
}
