import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { adhkar, duas, surahs } from "@/lib/content";
import { ContinueReading } from "@/components/resources/continue-reading";
import { PathProgress } from "@/components/learning/path-steps";
import { ResourceCard } from "@/components/resources/resource-card";

import { learningPaths, subjects } from "@/data/learning";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Learning centre", description: "Qur'an, adhkar, duas, audio and prayer times, made for reading on a phone." };

export default function ResourcesPage() {
  const kahf = surahs[17];
  return (
    <>
      <section className="relative isolate overflow-clip bg-emerald text-ivory">
        <div aria-hidden className="khatam absolute inset-0 -z-10 text-gold/[0.1]" />
        <div className="shell grid gap-x-16 gap-y-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
          <div><h1 className="display rise text-title">A quiet place to read</h1><p className="rise mt-6 max-w-[50ch] text-lg text-ivory/85" style={{ "--d": "90ms" } as React.CSSProperties}>Made for a phone, a hostel room and a slow connection. No account, no adverts, and your place is kept on your own device.</p></div>
          <ContinueReading />
        </div>
      </section>
      <section className="bg-white">
        <div className="shell section">
          <Link href="/resources/quran" className="group grid gap-x-12 gap-y-6 border-b border-line pb-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:pb-16">
            <div>
              <h2 className="display text-[clamp(3rem,2rem+5vw,6.5rem)] leading-[0.9] text-emerald">The Qur&apos;an</h2>
              <p className="mt-5 max-w-[50ch] text-lg text-muted">All 114 surahs in the Uthmani script, with M. M. Pickthall&apos;s translation and recitation for every verse.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald">Open the Qur&apos;an<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
            <p lang="ar" dir="rtl" aria-hidden className="arabic text-[clamp(4.5rem,3rem+7vw,9rem)] !leading-[1.35] text-gold transition-colors duration-500 group-hover:text-forest">ٱلْقُرْآن</p>
          </Link>
          <div id="paths" className="pt-14 md:pt-20">
            <h2 className="display text-title">Follow a path</h2>
            <p className="mt-4 max-w-[54ch] text-lg text-muted">Small steps in a sensible order. Tick them off and carry on another day.</p>
            <ul className="no-scrollbar -mx-5 mt-9 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-2 md:px-0 lg:grid-cols-6">
              {learningPaths.map((p, i) => (
                <li key={p.slug} className={cn("relative w-[17.5rem] shrink-0 snap-start md:w-auto", i < 2 ? "lg:col-span-3" : "lg:col-span-2")}>
                  <Link href={`/resources/paths/${p.slug}`} className={cn("group flex h-full min-h-[17rem] flex-col justify-between rounded-[1.5rem] p-6 transition-colors sm:p-8", i === 0 ? "bg-emerald text-ivory hover:bg-forest" : i === 1 ? "bg-stone hover:bg-sage-deep" : "bg-sage hover:bg-sage-deep")}>
                    <span><span className={cn("font-semibold", i === 0 ? "text-gold-light" : "text-laterite")}>{p.subject}</span><span className="display mt-1 block text-heading">{p.title}</span><span className="mt-3 block opacity-80">{p.summary}</span></span>
                    <span className="mt-6 flex items-end justify-between gap-4 text-sm"><PathProgress slug={p.slug} total={p.steps.length} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div id="subjects" className="pt-20 md:pt-28">
            <h2 className="display text-title">By subject</h2>
            <p className="mt-4 max-w-[54ch] text-lg text-muted">What you can do in each one today.</p>
            <ul className="mt-9 border-b border-line">
              {subjects.map((x) => (
                <li key={x.name} className="grid gap-x-10 gap-y-1 border-t border-line py-5 md:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_auto] md:items-baseline">
                  <h3 className="display text-3xl">{x.name}<span className="block font-sans text-sm font-normal tracking-normal text-muted">{x.meaning}</span></h3><p className="text-ink/85">{x.now}</p>
                  {x.href && <Link href={x.href} className="link-line justify-self-start py-1 font-semibold text-emerald">{x.linkLabel}</Link>}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[60ch] text-muted">Registration for a class opens only when a teacher, a room and a time are set. Until then you can <Link href="/contact?topic=classes" className="link-line font-semibold text-emerald">tell us which class you want</Link>.</p>
          </div>
          <h2 className="display pt-20 text-title md:pt-28">Every day</h2>
          <div className="mt-6 grid border-t border-line md:grid-cols-2 md:gap-x-16">
            <ResourceCard href="/resources/adhkar?set=morning" title="Morning adhkar" meta={`${adhkar.morning.length} remembrances`} body="With a counter for each one, and progress that resets every day." />
            <ResourceCard href="/resources/adhkar?set=evening" title="Evening adhkar" meta={`${adhkar.evening.length} remembrances`} body="To close the day, from after Asr." />
            <ResourceCard href="/resources/adhkar?set=duas" title="Duas" meta={`${duas.length} supplications`} body="Mostly from the Qur'an: for knowledge, parents, ease and forgiveness." />
            <ResourceCard href="/resources/lectures" title="Lectures and audio" meta="Listen" body="Recitation to start with. Recordings of our lectures will follow." />
            <ResourceCard href={`/resources/quran/${kahf.number}`} title="Surah al-Kahf" meta={`${kahf.count} verses`} body="A surah many Muslims read on Fridays." />
            <ResourceCard href="/resources/bookmarks" title="What you saved" meta="On this device" body="Verses, adhkar, articles and more." />
          </div>
          <p className="mt-10 max-w-[60ch] text-muted">Written lessons will be added after review by someone qualified. The <Link href="/prayer-times" className="link-line font-semibold text-emerald">monthly prayer timetable</Link> can be printed or saved as a PDF from its page.</p>
        </div>
      </section>
    </>
  );
}
