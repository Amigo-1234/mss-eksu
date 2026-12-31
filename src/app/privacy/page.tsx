import type { Metadata } from "next";
import { ConfirmNote } from "@/components/shared/confirm-note";
export const metadata: Metadata = { title: "Privacy", description: "What this website keeps, and where." };
const items = [
  { t: "What stays on your device", b: "Your department, level, interests and usual prayer place, if you choose to keep them. Saved items, adhkar and learning progress, prayer settings, the freshers' checklist, GPA entries, your reading place and dismissed announcements. They are stored in your browser. We cannot see them, and clearing your browser data removes them. You can also clear everything on the My MSSN page." },
  { t: "Your location", b: "Used only when you press “Find near me” on the prayer places page. The distance is worked out on your phone. Your position is not stored or sent to us." },
  { t: "The map", b: "If you open the map, its pictures come from OpenStreetMap, which will see your IP address and the area you look at. The page works without it." },
  { t: "What we collect", b: "Nothing. There are no accounts, no analytics and no advertising trackers." },
  { t: "Messages", b: "The contact, welfare, question and feedback forms open WhatsApp or your email app with your words filled in. What you type is not stored on this website or on your device. What you send is then handled by that service and by the person who receives it." },
  { t: "Audio", b: "When you press play, recitation is streamed from the Islamic Network (cdn.islamic.network), which will see your IP address as any website would." },
  { t: "Links to other websites", b: "sunnah.com, Google Calendar and WhatsApp have their own privacy policies." },
];
export default function PrivacyPage() {
  return (
    <section className="bg-ivory"><div className="mx-auto max-w-[46rem] px-5 pb-28 pt-12 md:pt-20">
      <h1 className="display text-title">Your privacy</h1>
      <div className="mt-10 border-b border-line">{items.map((i) => <div key={i.t} className="border-t border-line py-7"><h2 className="text-xl font-semibold">{i.t}</h2><p className="mt-2 text-lg leading-relaxed text-muted">{i.b}</p></div>)}</div>
      <ConfirmNote className="mt-8">This describes the preview as built. Review it before launch and again whenever forms, accounts or payments are added.</ConfirmNote>
    </div></section>
  );
}
