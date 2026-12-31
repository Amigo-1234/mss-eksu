"use client";
import Link from "next/link";
import { useToday } from "@/components/prayer/today-section";
import { formatTime } from "@/lib/dates";
import { prayerNames } from "@/lib/prayer";

/** The next calculated prayer in one line, kept apart from any mosque's own timetable. */
export function NextLine({ renderedAt }: { renderedAt: string }) {
  const { info } = useToday(renderedAt);
  return (
    <div className="border-l-2 border-gold pl-5">
      <p className="text-ivory/75">Next prayer, calculated for Ado-Ekiti</p>
      <p className="display mt-1 text-4xl tabular-nums">{info ? `${prayerNames[info.next.id]}, ${formatTime(info.next.at).toLowerCase()}` : "…"}</p>
      <Link href="/prayer-times" className="link-line mt-3 inline-block py-1 font-semibold text-gold-light">Full timetable</Link>
    </div>
  );
}
