"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { EventItem } from "@/types/content";
import { academicResources } from "@/data/academic-resources";
import { findDepartment } from "@/data/faculties";
import { checklist } from "@/data/freshers";
import { interests } from "@/data/interests";
import { prayerLocations } from "@/data/locations";
import { weeklyProgrammes } from "@/data/weekly";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { clearDevice, useMssn } from "@/hooks/use-mssn";
import { addDays, dayToDate, formatDate, formatParts, formatTime, relativeDay } from "@/lib/dates";
import { countdown, prayerNames } from "@/lib/prayer";
import { hasChoices } from "@/lib/preferences";
import { kindOf, savedGroups } from "@/lib/saved";
import { occurrences } from "@/lib/schedule";
import { cn } from "@/lib/utils";
import { DepartmentPicker } from "@/components/community/department-picker";
import { ArchOutline } from "@/components/ornament/arch";
import { useToday } from "@/components/prayer/today-section";
import { SaveIcon } from "@/components/resources/save-button";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/fields";

const NONE: string[] = [];
const totalSteps = checklist.reduce((n, s) => n + s.steps.length, 0);
const timeOfDay = (h: number) => (h < 12 ? "Good morning" : h < 16 ? "Good afternoon" : "Good evening");

export function MyMssn({ events, renderedAt }: { events: EventItem[]; renderedAt: string }) {
  const { prefs, update, ready } = useMssn();
  const { bookmarks } = useBookmarks();
  const [last] = useLocalStorage<{ surah: number; name: string; ayah: number } | null>("last-read", null);
  const [done] = useLocalStorage<string[]>("freshers-checklist", NONE);
  const { now, base, iso, info, hijriDate } = useToday(renderedAt);
  const [asking, setAsking] = useState(false);
  const week = useMemo(() => {
    const all = occurrences(events, weeklyProgrammes, iso, addDays(iso, 6), dayToDate(iso), iso);
    return Array.from({ length: 7 }, (_, i) => { const d = addDays(iso, i); return { d, items: all.filter((o) => o.day === d) }; });
  }, [events, iso]);

  const { faculty, department } = findDepartment(prefs.faculty, prefs.department);
  const known = ready && hasChoices(prefs);
  const place = prayerLocations.find((p) => p.id === prefs.place);
  const left = info && now ? countdown(info.next.at, now) : null;
  const hour = now ? Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Africa/Lagos" }).format(now)) : null;
  const study = academicResources.filter((r) => faculty && r.faculties?.includes(faculty.id) && (!r.levels || !prefs.level || r.levels.includes(prefs.level))).slice(0, 4);
  const groups = savedGroups.map((g) => ({ ...g, items: bookmarks.filter((b) => kindOf(b) === g.kind) })).filter((g) => g.items.length);

  return (
    <>
      <section className="relative isolate overflow-clip bg-emerald text-ivory">
        <div aria-hidden className="khatam absolute inset-0 -z-10 text-gold/[0.08]" />
        <div className="shell grid items-end gap-x-16 gap-y-10 pt-12 md:pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <div className="pb-2 lg:pb-20">
            <p className="text-ivory/80">{hour === null ? "As-salamu alaykum" : `As-salamu alaykum. ${timeOfDay(hour)}.`}</p>
            <h1 className="display mt-3 max-w-[14ch] text-title">{known && department ? department.name : "My MSSN"}</h1>
            <p className="mt-4 max-w-[48ch] text-lg text-ivory/85">
              {!ready ? "Opening your page" : known ? [faculty?.name, prefs.level && `${prefs.level} level`, place && `prays at the ${place.name}`].filter(Boolean).join(", ") || "Your own page, kept on this device." : "Your own page: what you saved, what is on this week and what helps with your course. No account needed."}
            </p>
            {ready && !known && <Button asChild variant="gold" size="lg" className="mt-7"><Link href="/freshers">Set it up in four minutes<ArrowRight aria-hidden /></Link></Button>}
            {ready && known && !prefs.finished && prefs.step > 0 && <Button asChild variant="gold" className="mt-7"><Link href="/freshers">Continue your welcome, step {prefs.step + 1}<ArrowRight aria-hidden /></Link></Button>}
          </div>
          <Link href="/prayer-times" className="group relative mx-auto block aspect-[1/1.02] w-full max-w-[19rem] text-gold lg:max-w-none">
            <span aria-hidden className="absolute inset-0 bg-emerald-dark transition-colors group-hover:bg-forest" style={{ clipPath: "url(#arch)" }} /><ArchOutline />
            <span className="absolute inset-x-6 bottom-8 text-center text-ivory">
              <span className="block text-ivory/75">Next prayer</span>
              <span className="display block text-6xl leading-none">{info ? prayerNames[info.next.id] : "…"}</span>
              <span className="mt-3 block text-lg tabular-nums text-gold-light">{info ? `${formatTime(info.next.at).toLowerCase()}${info.next.tomorrow ? " tomorrow" : ""}` : "calculating"}</span>
              <span className="block text-sm text-ivory/75">{left ? `in ${left.h ? `${left.h} h ` : ""}${left.m} min` : ""}</span>
            </span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="week-title" className="bg-white">
        <div className="shell py-12 md:py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1"><h2 id="week-title" className="display text-heading">The next seven days</h2><p className="text-muted">{formatDate(base)}, {hijriDate.day} {hijriDate.monthName} {hijriDate.year}</p></div>
          <ol className="no-scrollbar -mx-5 mt-6 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-7 md:px-0">
            {week.map(({ d, items }) => {
              const parts = formatParts(dayToDate(d));
              return (
                <li key={d} className={cn("w-40 shrink-0 snap-start rounded-2xl p-4 md:w-auto", items.length ? "bg-sage" : "border border-line")}>
                  <p className="text-sm text-muted">{d === iso ? "Today" : parts.weekday}</p><p className="display text-4xl leading-none">{parts.day}</p>
                  <div className="mt-4 space-y-2 text-sm">{items.length ? items.map((o) => <Link key={o.key} href={o.href} className="block font-semibold leading-snug hover:text-forest">{o.title}<span className="block font-normal text-muted">{o.time}</span></Link>) : <p className="text-muted">Free</p>}</div>
                </li>
              );
            })}
          </ol>
          <Link href="/events" className="link-line mt-6 inline-block py-1 font-semibold text-emerald">Open the calendar</Link>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="shell section grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 className="display text-heading">What you saved</h2>
            {!ready ? <p className="mt-4 text-muted">Looking</p> : groups.length ? groups.map((g) => (
              <div key={g.kind} className="mt-7">
                <h3 className="font-semibold text-laterite">{g.label}</h3>
                <ul className="mt-1 divide-y divide-line border-y border-line">
                  {g.items.slice(0, 5).map((b) => (
                    <li key={b.id} className="flex items-center justify-between gap-4 py-3.5">
                      <Link href={b.href} className="group min-w-0"><span className="block font-semibold group-hover:text-forest">{b.title}</span><span className="line-clamp-1 text-sm text-muted">{b.excerpt}</span></Link><SaveIcon item={b} />
                    </li>
                  ))}
                </ul>
                {g.items.length > 5 && <Link href="/resources/bookmarks" className="link-line mt-2 inline-block py-1 font-semibold text-emerald">All {g.items.length}</Link>}
              </div>
            )) : <p className="mt-4 max-w-[48ch] text-lg text-muted">Nothing yet. Tap the bookmark beside a programme, a verse, a place or an article and it will wait for you here.</p>}
          </div>
          <div className="space-y-12">
            <div>
              <h2 className="display text-heading">Pick up where you left off</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                <li><Link href={ready && last ? `/resources/quran/${last.surah}#ayah-${last.ayah}` : "/resources/quran"} className="flex items-center justify-between gap-4 py-4 font-semibold hover:text-forest">{ready && last ? `${last.name}, verse ${last.ayah}` : "Open the Qur'an"}<ArrowRight aria-hidden className="size-4 text-gold" /></Link></li>
                <li><Link href="/freshers#checklist" className="flex items-center justify-between gap-4 py-4 font-semibold hover:text-forest">First-session checklist<span className="font-normal text-muted">{ready ? done.length : 0} of {totalSteps}</span></Link></li>
              </ul>
            </div>
            {ready && prefs.interests.length > 0 && (
              <div><h2 className="display text-heading">For your interests</h2><ul className="mt-4 divide-y divide-line border-y border-line">{interests.filter((i) => prefs.interests.includes(i.id)).map((i) => <li key={i.id}><Link href={i.href} className="flex items-baseline justify-between gap-4 py-3.5 hover:text-forest"><span className="font-semibold">{i.linkLabel}</span><span className="shrink-0 text-sm text-muted">{i.label}</span></Link></li>)}</ul></div>
            )}
            {ready && study.length > 0 && (
              <div><h2 className="display text-heading">For {faculty!.shortName}</h2><ul className="mt-4 divide-y divide-line border-y border-line">{study.map((r) => <li key={r.id}><a href={r.href} target="_blank" rel="noopener" className="flex items-center justify-between gap-4 py-3.5 font-semibold hover:text-forest">{r.title}<ArrowUpRight aria-hidden className="size-4 shrink-0 text-gold" /></a></li>)}</ul></div>
            )}
          </div>
        </div>
      </section>

      <section id="manage" className="bg-white">
        <div className="shell section grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div>
            <h2 className="display text-title">Your choices</h2>
            <p className="mt-5 max-w-[40ch] text-lg text-muted">Kept in this browser, on this device. MSSN EKSU cannot see them, and they do not follow you to another phone.</p>
          </div>
          {ready && (
            <div className="space-y-10">
              <DepartmentPicker value={prefs} onChange={update} />
              <fieldset><legend className="font-semibold">Interests</legend><div className="mt-3 flex flex-wrap gap-2">{interests.map((i) => { const on = prefs.interests.includes(i.id); return <Chip key={i.id} on={on} onClick={() => update({ interests: on ? prefs.interests.filter((x) => x !== i.id) : [...prefs.interests, i.id] })}>{i.label}</Chip>; })}</div></fieldset>
              <fieldset><legend className="font-semibold">Usual prayer place</legend><div className="mt-3 flex flex-wrap gap-2">{prayerLocations.map((p) => <Chip key={p.id} on={prefs.place === p.id} onClick={() => update({ place: prefs.place === p.id ? null : p.id })}>{p.name}</Chip>)}</div></fieldset>
              <div className="border-t border-line pt-7">
                {asking ? (
                  <div role="alertdialog" aria-labelledby="clear-q" className="rounded-2xl bg-stone p-6"><p id="clear-q" className="font-semibold">Clear your choices, saved items, reading place, checklist and settings from this device? This cannot be undone.</p><div className="mt-4 flex flex-wrap gap-3"><Button variant="wine" size="sm" autoFocus onClick={() => { clearDevice(); setAsking(false); }}>Yes, clear everything</Button><Button variant="outline" size="sm" onClick={() => setAsking(false)}>Keep them</Button></div></div>
                ) : <Button variant="outline" onClick={() => setAsking(true)}>Clear this device</Button>}
              </div>
            </div>
          )}
        </div>
      </section>
      <p className="sr-only" role="status">{week[0].items.length ? `${relativeDay(iso, iso)}: ${week[0].items.map((o) => o.title).join(", ")}` : ""}</p>
    </>
  );
}
