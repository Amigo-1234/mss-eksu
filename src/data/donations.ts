import type { DonationCampaign, FaqItem } from "@/types/content";
import { dawahWeekend } from "./campaign";

export const donationCampaigns: DonationCampaign[] = [
  { id: "general", title: "Where it is needed most", purpose: "Supports the day-to-day work of the branch: programmes, learning and community initiatives.", budget: null, suggestedAmounts: [1000, 2500, 5000, 10000], minimum: null },
  { id: "dawah-weekend", title: "Da'wah Weekend", purpose: "Helps meet the published budget for the 2026/2027 programme. The 1K Challenge starts at ₦1,000.", budget: dawahWeekend.budget, suggestedAmounts: [1000, 2000, 5000, 20000], minimum: dawahWeekend.challenge.minimum, href: "/dawah-weekend" },
  { id: "welfare", title: "Student welfare", purpose: "For members who face hardship during the session.", budget: null, suggestedAmounts: [2000, 5000, 10000, 20000], minimum: null },
  { id: "education", title: "Educational support", purpose: "Sponsorship and study materials for students who need them.", budget: null, suggestedAmounts: [2000, 5000, 10000, 25000], minimum: null },
];

export const donationFaq: FaqItem[] = [
  { question: "Why can't I give yet?", answer: "This website will only open giving after the MSSN EKSU executives confirm the account and approve it in writing." },
  { question: "Will the website take my card details?", answer: "No. Giving will be by bank transfer from your own bank app. The website never asks for card or bank details." },
  { question: "Will I get a receipt?", answer: "The website cannot see transfers, so it cannot confirm them. The Financial Secretary's process for receipts will be published here once agreed." },
  { question: "How will I know what the money did?", answer: "The page is ready to publish campaign reports. It will only ever show figures supplied by the executives." },
];
