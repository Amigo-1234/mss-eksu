import type { Administration, FaqItem, Milestone } from "@/types/content";

const ABOUT = "https://mssn-eksu.vercel.app/about";

export const vision =
  "A thriving Muslim community at the university, where every member is valued, supported and able to reach their full potential in faith, in study and in character.";

export const mission =
  "To help Muslim students deepen their understanding of Islam, excel in their studies, look after one another and serve the wider community.";

/** Condensed from the mission section of the existing homepage. */
export const commitments = [
  { id: "faith", word: "Faith", title: "Spiritual development", body: "Regular prayer, Qur'an study and shared reminders that help members grow closer to Allah and live by what they learn." },
  { id: "knowledge", word: "Knowledge", title: "Academic excellence", body: "Study groups, mentorship and academic initiatives that help every member do well in their course." },
  { id: "kinship", word: "Kinship", title: "Brotherhood and sisterhood", body: "Respect, support and solidarity across every faculty, level and background." },
  { id: "leadership", word: "Leadership", title: "Leadership development", body: "Mentorship and skills workshops that prepare members to lead with confidence and compassion." },
  { id: "service", word: "Service", title: "Community service", body: "Volunteering, outreach and service projects that do good on campus and beyond it." },
] as const;

export const objectives = [
  { title: "Religious life", body: "Give members opportunities to understand Islam, strengthen their connection with Allah and live by Islamic principles." },
  { title: "Education", body: "Build a culture of academic excellence in every field of study." },
  { title: "Ethical unity", body: "Welcome and value people of every background." },
  { title: "Education sponsorship", body: "Support students who need help to stay in school, and open doors that poverty keeps shut." },
  { title: "Research", body: "Encourage research that advances knowledge and takes on problems society faces." },
  { title: "Brotherhood and sisterhood", body: "Grow mutual respect, support and solidarity." },
  { title: "Leadership", body: "Develop confident, compassionate leaders for the university and beyond." },
  { title: "Community engagement", body: "Organise volunteering, service and outreach." },
];

export const values = [
  { title: "Sincerity", body: "Doing the work for Allah's sake." },
  { title: "Learning", body: "Taking both religious and academic study seriously." },
  { title: "Mercy", body: "Meeting people with kindness first." },
  { title: "Unity", body: "One community across tribes, tongues and faculties." },
  { title: "Service", body: "Leaving the campus better than we found it." },
];

const national = { status: "published" as const, source: ABOUT };
export const nationalHistory: Milestone[] = [
  { date: "18 April 1954", title: "The Society is founded", body: "Three students of Methodist Boys' High School, Lagos, lead the effort: Tajudeen Adisa Aromoshodu, Sumola Akin Luguda and Abdurrahman Alade Sahid.", verification: national },
  { date: "30 May 1954", title: "Official launch", body: "MSSN is launched at the Ansar-Ud-Deen Alakoro Mosque School Hall in Lagos.", verification: national },
  { date: "Within a year", title: "Branches spread", body: "Schools in Lagos, Abeokuta, Ibadan, Ilesha, Ijebu-Ode and Ikorodu form their own branches.", verification: national },
  { date: "1955", title: "First national conference", body: "Oba Adeniji Adele II of Lagos opens the conference. Abdullateef Adegbite is elected National President and A.R.A. Sahid Secretary-General.", verification: national },
  { date: "Two years on", title: "A national presence", body: "The Society is present in nearly all government schools in the North.", verification: national },
];

/**
 * Names and offices as printed on MSSN EKSU flyers, November and December 2026.
 * A null name means the office has not appeared on a flyer with its holder.
 */
const OFFICES: [role: string, responsibilities: string, name?: string][] = [
  ["Ameer", "Leads the branch and speaks for it.", "Mutiullahi Abdulhafeez I."],
  ["Ameerah", "Leads the sisters' circle and its programmes.", "Sanusi Nimotallahi J."],
  ["Khatibah", "Serves the sisters' circle.", "Olorunnisola Muslimah"],
  ["Sisters' P.R.O.", "Handles publicity for sisters' programmes.", "Adegite Azeezat"],
  ["Da'wah Coordinator 1", "Helps to plan classes and reminders.", "Habeeb Olayemi K."],
  ["Da'wah Coordinator 3", "Helps to plan classes and reminders.", "Toyyib Oladeji"],
  ["Da'wah Weekend Chairman", "Leads the 2026/2027 Da'wah Weekend.", "Oseni Islam"],
  ["General Secretary", "Keeps records, minutes and correspondence."],
  ["Public Relations Officer", "Handles publicity, news and this website."],
];
const person = (role: string, responsibilities: string, name: string | null = null) => ({ role, responsibilities, name, photo: null });
export const administrations: Administration[] = [
  { session: "2026/2027", current: true, members: OFFICES.map((o) => person(...o)) },
  { session: "2024/2025", current: false, members: [person("Ameer", "", "Ali Hasan (Ad-daheey)")] },
  { session: "Session to be confirmed", current: false, members: [person("Ameer", "", "AbdurRosheed Usamah Abidemi")] },
];

export const generalFaq: { group: string; items: FaqItem[] }[] = [
  {
    group: "About MSSN EKSU",
    items: [
      { question: "What is MSSN EKSU?", answer: "It is the Ekiti State University branch of the Muslim Students' Society of Nigeria, a national society founded in Lagos in 1954.", href: "/about", linkLabel: "Read our story" },
      { question: "Who is it for?", answer: "Muslim students at Ekiti State University. Alumni, staff, parents and friends of the community are welcome to follow and support its work." },
      { question: "How do I get involved?", answer: "Come to a programme, or send a message and say hello. If you are new to the university, begin with the freshers' page.", href: "/freshers", linkLabel: "Go to the freshers' page" },
    ],
  },
  {
    group: "Prayer times and learning",
    items: [
      { question: "Are the prayer times official?", answer: "They are calculated for Ado-Ekiti from the position of the sun. They are not the congregational timetable of any mosque, so follow your mosque for jama'ah and Jumu'ah.", href: "/prayer-times", linkLabel: "See prayer times" },
      { question: "Why might the Hijri date differ from the one announced?", answer: "The date here is calculated. Months begin with the sighting of the moon, so local announcements can be a day earlier or later. You can adjust the date on the prayer times page." },
      { question: "Where does the Qur'an text come from?", answer: "The Arabic is the Tanzil Uthmani text. The English is M. M. Pickthall's 1930 translation. Both are reproduced as published.", href: "/resources/quran", linkLabel: "Open the Qur'an" },
    ],
  },
  {
    group: "Giving",
    items: [
      { question: "Can I donate through this website?", answer: "Not yet. The account details are being confirmed and giving will open when the executives approve it.", href: "/donate", linkLabel: "See how giving will work" },
      { question: "What would my gift support?", answer: "Islamic programmes, student welfare, educational sponsorship, community initiatives and da'wah activities." },
    ],
  },
  {
    group: "Your privacy",
    items: [
      { question: "Does this website collect my data?", answer: "Your department, interests, checklist, saved items and settings stay on your own device. There are no accounts and no tracking.", href: "/privacy", linkLabel: "Read the privacy notice" },
    ],
  },
];
