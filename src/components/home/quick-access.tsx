"use client";
import Link from "next/link";
import { ArrowRight, BookOpenText, CalendarDays, Compass, MapPin, MoonStar, UsersRound } from "lucide-react";
import { findDepartment } from "@/data/faculties";
import { useMssn } from "@/hooks/use-mssn";
import { hasChoices } from "@/lib/preferences";

const doors = [
  { label: "I'm new to EKSU", href: "/freshers", Icon: Compass },
  { label: "Find my community", href: "/community", Icon: UsersRound },
  { label: "Prayer times", href: "/prayer-times", Icon: MoonStar },
  { label: "Find a mosque", href: "/prayer-locations", Icon: MapPin },
  { label: "Academic support", href: "/academic-support", Icon: BookOpenText },
  { label: "Upcoming programmes", href: "/events?view=agenda", Icon: CalendarDays },
];

/** Six doors into the website, and a way back for someone who has been here before. */
export function QuickAccess() {
  const { prefs, ready } = useMssn();
  const known = ready && hasChoices(prefs);
  const { department } = findDepartment(prefs.faculty, prefs.department);
  return (
    <section aria-labelledby="quick-title" className="bg-ivory">
      <div className="shell pb-6 pt-14 md:pt-20">
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <h2 id="quick-title" className="display text-heading">{known ? "Welcome back" : "What do you need today?"}</h2>
          {known && <Link href="/my-mssn" className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald">{department ? `Your page: ${department.name}` : "Open your page"}<ArrowRight aria-hidden className="size-4" /></Link>}
        </div>
        <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-6 md:gap-x-5 lg:grid-cols-6">
          {doors.map(({ label, href, Icon }) => (
            <li key={href}>
              <Link href={href} className="group block text-center">
                <span style={{ clipPath: "url(#arch)" }} className="flex aspect-[4/4.4] items-end justify-center bg-sage pb-[22%] text-emerald transition-colors duration-500 group-hover:bg-emerald group-hover:text-gold-light"><Icon aria-hidden className="size-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)]" strokeWidth={1.5} /></span>
                <span className="mt-3 block text-[0.9rem] font-semibold leading-snug sm:text-base">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
