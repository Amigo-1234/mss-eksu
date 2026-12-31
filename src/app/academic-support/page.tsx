import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { campus } from "@/data/images";
import { academicResources, tutorialSessions } from "@/data/academic-resources";
import { academicRequests } from "@/data/requests";
import { GpaCalculator } from "@/components/academic/gpa-calculator";
import { ResourceLibrary } from "@/components/academic/resource-library";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { Photo } from "@/components/shared/photo";
import { RequestForm } from "@/components/shared/request-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { dayToDate, formatDate, formatTime } from "@/lib/dates";

export const metadata: Metadata = { title: "Academic support", description: "A study library, tutorials, study groups and a GPA calculator for Muslim students at EKSU." };

export default function AcademicSupportPage() {
  return (
    <>
      <section className="bg-ivory">
        <div className="shell grid gap-x-16 gap-y-10 pb-16 pt-12 md:pt-20 lg:grid-cols-2 lg:items-center lg:pb-24">
          <div>
            <h1 className="display rise text-title text-emerald">Study well, and study together</h1>
            <p className="rise mt-6 max-w-[48ch] text-lg text-muted" style={{ "--d": "90ms" } as React.CSSProperties}>Good results are worth working for, and nobody has to work for them alone.</p>
            <div className="rise mt-8 flex flex-wrap gap-3"><Button asChild><a href="#library">Open the library</a></Button><Button asChild variant="outline"><a href="#ask">Ask for a tutorial</a></Button><Button asChild variant="outline"><a href="#gpa">GPA calculator</a></Button></div>
          </div>
          <Photo photo={campus.library} sizes="(min-width:1024px) 46vw, 100vw" fill preload imageClassName="aspect-[4/3]" />
        </div>
      </section>

      <section id="library" className="bg-white">
        <div className="shell section">
          <SectionHeading title="The study library" lead="Journals, textbooks and services that are free to you, checked and explained." className="mb-9" />
          <Suspense fallback={<p role="status" className="min-h-[30rem] text-muted">Loading the library</p>}><ResourceLibrary items={academicResources} /></Suspense>
          <ConfirmNote className="mt-8">Past questions, lecture notes and course codes can be added once MSSN EKSU supplies material it has permission to share.</ConfirmNote>
        </div>
      </section>

      <section id="ask" className="bg-sage">
        <div className="shell section grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <SectionHeading title="Tutorials and study groups" />
            {tutorialSessions.length ? (
              <ul className="mt-8 divide-y divide-forest/25 border-y border-forest/25">{tutorialSessions.map((t) => <li key={t.id} className="py-5"><p className="text-lg font-semibold">{t.courseCode}: {t.title}</p><p className="text-ink/85">{formatDate(dayToDate(t.date))}, {formatTime(dayToDate(t.date, t.startTime))}, {t.venue}. With {t.tutor}.</p></li>)}</ul>
            ) : (
              <p className="mt-6 max-w-[46ch] text-lg text-ink/85">No tutorial timetable has been published this session. Asking is how one gets started, so tell us the course that worries you.</p>
            )}
            <h3 className="display mt-12 text-heading">Before an exam</h3>
            <ul className="mt-4 max-w-[46ch] divide-y divide-forest/25 border-y border-forest/25">
              <li className="py-4">Get the official timetable from your department. Group messages can be wrong.</li>
              <li className="py-4">Work through old questions with the notes closed. Then open them.</li>
              <li className="py-4">Plan around prayer. Check the <Link href="/prayer-times" className="link-line font-semibold text-emerald">times for that day</Link> before a long paper.</li>
            </ul>
          </div>
          <div className="rounded-[1.5rem] bg-white p-5 sm:p-9 lg:self-start"><RequestForm kinds={academicRequests} legend="What would you like to do?" /></div>
        </div>
      </section>

      <section id="gpa" className="bg-stone"><div className="shell section"><SectionHeading title="GPA calculator" lead="Enter what you have, or try out the grades you are aiming for. It stays on this device." className="mb-10" /><GpaCalculator /></div></section>

      <section className="bg-emerald text-ivory"><div className="shell grid gap-x-16 gap-y-8 py-16 md:grid-cols-2 md:py-20">
        <div><h2 className="display text-heading">If money is the problem</h2><p className="mt-3 max-w-[44ch] text-ivory/85">Tell us before the deadline, while there is still time to do something.</p><Link href="/welfare" className="link-line mt-4 inline-block py-1 font-semibold text-gold-light">How welfare works</Link></div>
        <div><h2 className="display text-heading">Scholarships and training</h2><p className="mt-3 max-w-[44ch] text-ivory/85">Only opportunities we could trace to the people who run them.</p><Link href="/opportunities" className="link-line mt-4 inline-block py-1 font-semibold text-gold-light">See opportunities</Link></div>
      </div></section>
    </>
  );
}
