import type { EventCategory, EventItem } from "@/types/content";
import { dawahWeekend } from "./campaign";
import { FLYERS } from "./weekly";

export const eventCategories: EventCategory[] = ["Da'wah", "Lectures", "Academic", "Sisters", "Ramadan", "Freshers", "Outreach"];

const MINI = "Mini Masjid, opposite the Engineering lecture theatre";
const usrah = (week: number, date: string, title: string, speaker: string, venue = MINI): EventItem => ({
  slug: `usrah-class-week-${week}`,
  title: `Usrah Class: ${title}`,
  category: "Lectures",
  summary: `Week ${week}, with ${speaker}.`,
  body: [`The topic for week ${week} of the Sunday Usrah Class. The teacher on the flyer is ${speaker}.`, "Usrah Class meets on Sundays at 9:30 am and is open to every Muslim student."],
  startDate: date, startTime: "09:30", venue,
  registration: { kind: "none" },
  verification: FLYERS,
});

export const events: EventItem[] = [
  {
    slug: "dawah-weekend-2026-2027",
    title: "2026/2027 Da'wah Weekend",
    category: "Da'wah",
    summary: "Didactic Perspicacity: a weekend of spreading the light of Islam, with a Qur'an competition and paper presentations.",
    body: [...dawahWeekend.intro, "Two competitions lead up to it: a Qur'an competition between faculties and a paper presentation between hostels."],
    startDate: null,
    venue: null,
    registration: dawahWeekend.registrationUrl ? { kind: "open", href: dawahWeekend.registrationUrl } : { kind: "contact" },
    featured: true,
    externalHref: "/dawah-weekend",
    externalLabel: "Visit the Da'wah Weekend page",
    verification: { ...FLYERS, note: "The flyers do not show the date or venue of the weekend itself." },
  },
  {
    slug: "117th-ivc",
    title: "117th IVC: The Journey to Paradise",
    category: "Da'wah",
    summary: "The MSSN B-Zone vacation course at the proposed Al-Ummah University, Ogun State.",
    body: [
      "MSSN B-Zone holds this course for members across the zone, from 23 December 2026 to 1 January 2027. That is 14 to 23 Rajab 1448.",
      "The theme is The Journey to Paradise. The memory verses are Qur'an 13:18–29.",
      "The main venue is on the Ibadan-Lagos Expressway at Ogunmakin. There are also centres at Auchi Polytechnic for the Edo and Delta axis, and in Port Harcourt for the Rivers axis.",
    ],
    startDate: "2026-12-23",
    endDate: "2027-01-01",
    venue: "Proposed Al-Ummah University, Ogunmakin, Ogun State",
    registration: { kind: "organiser" },
    externalHref: "http://events.mssnbzone.ng",
    externalLabel: "Go to the B-Zone events site",
    verification: { ...FLYERS, note: "This is an MSSN B-Zone programme, not one run by the EKSU branch." },
  },
  {
    slug: "freshers-orientation-2026",
    title: "Freshers' Orientation",
    category: "Freshers",
    summary: "The Muslim undergraduate in the university community: academic excellence, Islamic values and preparing for the Akhirah.",
    body: [
      "An orientation for all Muslim freshers. The theme on the flyer is “The Muslim Undergraduate in the University Community: Balancing Academic Excellence, Islamic Values, and Preparing for the Akhirah”.",
      "The speaker on the flyer is Prof. Abduroheem Kamaldeen, Sub Dean, Faculty of Agriculture.",
    ],
    startDate: "2026-12-05", startTime: "09:30", venue: "Science Twin Hall",
    registration: { kind: "none" },
    externalHref: "/freshers", externalLabel: "Open the freshers' page",
    verification: FLYERS,
  },
  {
    slug: "sisters-circle-december-2026",
    title: "Sisters' Circle: rulings for believing women",
    category: "Sisters",
    summary: "Commentary on a book by Shaykh Salih al-Fawzan, with Ustadh Habeeb Olayemi K.",
    body: ["A reading of “Notes on rulings that are specific to believing women” by Shaykh Salih al-Fawzan. The teacher on the flyer is Ustadh Habeeb Olayemi K., Da'wah Coordinator 1.", "Sisters' Circle meets every Thursday, right after Zuhr. It is for sisters only."],
    startDate: "2026-12-03", venue: MINI,
    registration: { kind: "none" },
    verification: FLYERS,
  },
  usrah(5, "2026-11-29", "the importance of seeking Islamic knowledge", "Ustadh Ahmad Rufai Babatunde", "EKSU Central Mosque"),
  {
    slug: "sisters-gathering-2026",
    title: "Sisters' Gathering",
    category: "Sisters",
    summary: "A day of sisterhood, love and learning.",
    body: ["The flyer invites sisters to a day of sisterhood, love, learning and beautiful memories."],
    startDate: "2026-11-27", venue: null,
    registration: { kind: "none" },
    verification: FLYERS,
  },
  usrah(4, "2026-11-22", "Al-Jannah, and how to attain it", "Ustadh Ali Hasan (Ad-daheey)"),
  usrah(3, "2026-11-15", "being a Muslim student in today's world", "Ustadh AbdurRosheed Usamah Abidemi"),
  usrah(2, "2026-11-08", "preparation for the Hereafter", "Ustadh Toyyib Oladeji"),
];
