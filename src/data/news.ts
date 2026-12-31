import type { Article, ImageAsset } from "@/types/content";
import { dawahWeekend } from "./campaign";
import { FLYERS } from "./weekly";
import { flyers } from "./flyers";

const author = "Prepared from MSSN EKSU flyers";

const flyerImage = (id: string): ImageAsset | undefined => flyers.find((f) => f.id === id);

/** Flyers carry event dates but not posting dates, so `publishedAt` stays null. */
export const articles: Article[] = [
  {
    slug: "dawah-weekend-competitions",
    title: "Faculties and hostels to compete at Da'wah Weekend",
    dek: "A Qur'an competition for faculties and a paper presentation for hostels join the 2026/2027 programme.",
    category: "Campaigns",
    publishedAt: null, author, featured: true,
    image: flyerImage("quran-competition"),
    body: [
      "MSSN EKSU has announced two competitions for the 2026/2027 Da'wah Weekend: an Inter-Faculty Qur'an Competition and an Inter-Hostel Paper Presentation.",
      `The theme of the weekend is ${dawahWeekend.theme}. Its memory verses are Surah Luqman, verses 13–19.`,
      "Oseni Islam is the Da'wah Weekend chairman. Registration is open: ₦1,500 until 15 January 2027, and ₦2,000 after that.",
    ],
    sourceHref: "/dawah-weekend", sourceLabel: "Visit the Da'wah Weekend page",
    verification: FLYERS,
  },
  {
    slug: "coordinated-taleem",
    title: "Coordinated Ta'leem brings five subjects together",
    dek: "Tawheed, Seerah, Adab, Fiqh and Tafseer, for every Muslim student at EKSU.",
    category: "Academics",
    publishedAt: null, author,
    image: flyerImage("coordinated-taleem"),
    body: [
      "MSSN EKSU has announced a Coordinated Ta'leem for all Muslim students of the university. Its aim is to unite students and strengthen their learning and understanding of Islam.",
      "It covers five subjects: Tawheed, the oneness of Allah; Seerah, the life of the Prophet; Adab, Islamic manners; Fiqh, Islamic rulings; and Tafseer, understanding the verses of the Qur'an.",
      "The start date on the flyer is Saturday 5 December 2026. The timetable and venue were to be announced separately.",
    ],
    sourceHref: "/programmes", sourceLabel: "See the weekly programme",
    verification: FLYERS,
  },
  {
    slug: "usrah-class-november",
    title: "Four Sundays of Usrah Class",
    dek: "From preparing for the Hereafter to the importance of Islamic knowledge.",
    category: "Community",
    publishedAt: null, author,
    body: [
      "The Sunday Usrah Class followed a different topic each week in November 2026.",
      "On 8 November it was preparation for the Hereafter, with Ustadh Toyyib Oladeji. On 15 November, how to be a Muslim student in today's world, with Ustadh AbdurRosheed Usamah Abidemi. On 22 November, the means of attaining Al-Jannah, with Ustadh Ali Hasan. On 29 November, the importance of seeking Islamic knowledge, with Ustadh Ahmad Rufai Babatunde.",
      "Classes are at 9:30 am. Most meet at the Mini Masjid, opposite the Engineering lecture theatre and beside the new ICT building.",
    ],
    sourceHref: "/events", sourceLabel: "See all events",
    verification: FLYERS,
  },
  {
    slug: "sisters-circle-thursdays",
    title: "Sisters' Circle meets every Thursday",
    dek: "A safe space to learn, share and ask questions, right after Zuhr.",
    category: "Community",
    publishedAt: null, author,
    body: [
      "Sisters' Circle is a safe space for Muslim sisters to learn, share, ask questions and grow in faith and sisterhood together. It is for sisters only.",
      "It meets every Thursday, right after Zuhr, at the Mini Masjid.",
      "Recent topics include sincerity, and a reading of Shaykh Salih al-Fawzan's notes on rulings that are specific to believing women.",
    ],
    sourceHref: "/programmes", sourceLabel: "See the weekly programme",
    verification: FLYERS,
  },
  {
    slug: "higher-institution-conference",
    title: "Thanks after the conference of Ekiti Muslim students",
    dek: "The MSSN Ekiti State Area Unit thanks everyone who helped with its Higher Institution Conference.",
    category: "Community",
    publishedAt: null, author,
    body: [
      "The MSSN Ekiti State Area Unit has thanked everyone who contributed to its Higher Institution Conference of Ekiti Muslim Students: guests, speakers, coordinators, executives, members and the wider Ummah.",
      "The conference topic was “The Qur'an and Knowledge: Pathways to Excellence”.",
    ],
    verification: { ...FLYERS, note: "This was an Area Unit programme. The flyer does not give its date." },
  },
];
