import type { FaqItem, Verification } from "@/types/content";

const FLYER: Verification = {
  status: "published",
  source: "2026/2027 Da'wah Weekend flyers on the MSSN EKSU Facebook page",
};

export const dawahWeekend = {
  slug: "dawah-weekend",
  session: "2026/2027",
  name: "Da'wah Weekend",
  theme: "Didactic Perspicacity",
  themeGloss: "Didactic: meant to teach. Perspicacity: seeing clearly.",
  intro: [
    "Da'wah Weekend brings the MSSN EKSU community together to learn and to invite others to learn.",
    "This session's theme, Didactic Perspicacity, joins two ideas: teaching, and the clear sight that good teaching gives. The programme takes its passage from Surah Luqman, where a father sits with his son and teaches him what matters most.",
  ],
  memoryLane: { name: "Memory Lane", surah: 31, from: 13, to: 19, label: "Surah Luqman, verses 13–19" },
  tagline: "A weekend of spreading the light of Islam.",
  competitions: [
    { title: "Inter-Faculty Qur'an Competition", body: "Between the faculties of the university." },
    { title: "Inter-Hostel Paper Presentation", body: "Between the hostels." },
  ],
  /** The two tickets on the flyer: early bird from 19 December to 15 January, late bird from 15 January. */
  fees: { earlyBird: { amount: 1500, until: "15 January 2027" }, lateBird: { amount: 2000, from: "15 January 2027" } },
  challenge: {
    name: "1K Challenge",
    minimum: 1000,
    steps: [
      { title: "Give at least ₦1,000", body: "One thousand naira is the starting point. Anyone can take part, and anyone can give more." },
      { title: "Invite one more person", body: "Pass the challenge to a friend, a classmate or an old member of the Society." },
    ],
    message:
      "I'm taking part in the MSSN EKSU 1K Challenge for the 2026/2027 Da'wah Weekend: give at least ₦1,000 and invite one more person to join. Will you be my one?",
  },
  /** Target budget from the flyer. It is not a record of money received. */
  budget: 1_500_000,
  schedule: { date: null as string | null, venue: null as string | null },
  /** Decoded from the QR code on three of the flyers. The form's title matches the event. */
  registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLScSadJXGfEL0HWRCKEGJ4_MBkUXM_5Baarl0Pg9ciGj7C9a-g/viewform" as string | null,
  verification: FLYER,
  faq: [
    { question: "When and where is Da'wah Weekend?", answer: "The date and venue have not been published here yet. Once MSSN EKSU announces them, this page and the events calendar will both show them." },
    { question: "How do I register?", answer: "Fill in the registration form linked on this page. Early bird is ₦1,500 until 15 January 2027. After that it is ₦2,000.", href: "/dawah-weekend#registration", linkLabel: "Go to registration" },
    { question: "What are the competitions?", answer: "There is an Inter-Faculty Qur'an Competition and an Inter-Hostel Paper Presentation." },
    { question: "What is the 1K Challenge?", answer: "Each person gives at least ₦1,000 towards Da'wah Weekend and invites one more person to do the same." },
    { question: "What does the ₦1,500,000 figure mean?", answer: "It is the published fundraising budget: the amount the programme is planned to need. It is not the amount raised so far." },
    { question: "Can I give now?", answer: "Not through this website yet. The account details are being confirmed, and giving will open when the executives approve it.", href: "/donate", linkLabel: "See how giving will work" },
    { question: "What is Memory Lane about?", answer: "It is the memory passage for the weekend: Surah Luqman, verses 13–19. You can read and listen to the passage on this page. The format will be added when it is confirmed." },
  ] satisfies FaqItem[],
};
