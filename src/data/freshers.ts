import type { FaqItem } from "@/types/content";

export interface ChecklistStep { id: string; title: string; body: string; href?: string; linkLabel?: string }
export interface ChecklistStage { id: string; title: string; steps: ChecklistStep[] }

export const checklist: ChecklistStage[] = [
  {
    id: "arrive", title: "Before you settle in",
    steps: [
      { id: "prayer", title: "Save the prayer times for Ado-Ekiti", body: "Times may differ from home. Keep the page on your phone.", href: "/prayer-times", linkLabel: "Prayer times" },
      { id: "hello", title: "Say salaam to MSSN EKSU", body: "Tell us your name, your department and what you need help with.", href: "/contact", linkLabel: "Contact us" },
      { id: "prayer-place", title: "Find where people pray near your faculty", body: "The Mini Masjid is opposite the Engineering lecture theatre, beside the new ICT building.", href: "/prayer-locations", linkLabel: "Prayer places" },
    ],
  },
  {
    id: "first-month", title: "Your first month",
    steps: [
      { id: "attend", title: "Attend one programme", body: "You don't need to know anyone. Come as you are.", href: "/events", linkLabel: "See events" },
      { id: "meet", title: "Meet two Muslim students in your department", body: "Ask about lectures, notes and how to avoid carry-overs.", href: "/community", linkLabel: "Find them" },
      { id: "adhkar", title: "Start a daily habit", body: "Morning and evening adhkar take only a few minutes.", href: "/resources/adhkar", linkLabel: "Open adhkar" },
    ],
  },
  {
    id: "session", title: "Through the session",
    steps: [
      { id: "gpa", title: "Set a GPA target", body: "Work out what each course needs to contribute.", href: "/academic-support#gpa", linkLabel: "GPA calculator" },
      { id: "serve", title: "Offer one skill", body: "Design, writing, teaching, cooking. Every programme needs hands.", href: "/programmes#volunteer", linkLabel: "Offer your time" },
      { id: "bring", title: "Bring someone along", body: "Remember how your first week felt, and invite the next person." },
    ],
  },
];

export const freshersFaq: FaqItem[] = [
  { question: "Do I have to be very religious to join?", answer: "No. People come at different points in their faith, and everyone is still learning." },
  { question: "Is there something for sisters?", answer: "Yes. Sisters' Circle meets every Thursday, right after Zuhr, at the Mini Masjid. It is for sisters only.", href: "/sisters", linkLabel: "The sisters' page" },
  { question: "I'm struggling with money, food or housing. Who do I tell?", answer: "Start on the welfare page. Share only what you are comfortable sharing.", href: "/welfare", linkLabel: "Ask for help" },
  { question: "Will it take time away from my studies?", answer: "You choose what to join. Study groups and mentorship are part of the Society's work, so it should help your studies." },
];
