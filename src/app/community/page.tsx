import type { Metadata } from "next";
import { Suspense } from "react";
import { CommunityFinder } from "@/components/community/community-finder";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { ACADEMIC_SOURCE, faculties } from "@/data/faculties";

export const metadata: Metadata = { title: "Find your community", description: "Find Muslim students in your faculty and department at Ekiti State University." };

export default function CommunityPage() {
  return (
    <section className="bg-ivory">
      <div className="shell pb-24 pt-12 md:pb-32 md:pt-20">
        <h1 className="display rise max-w-[14ch] text-title">Find your people at EKSU</h1>
        <p className="rise mt-5 max-w-[52ch] text-lg text-muted" style={{ "--d": "90ms" } as React.CSSProperties}>Twelve faculties, one community. Choose your department to see who and what is near you.</p>
        <div className="mt-12"><Suspense fallback={<p role="status" className="min-h-[34rem] text-muted">Loading the {faculties.length} faculties</p>}><CommunityFinder /></Suspense></div>
        <ConfirmNote className="mt-14">Departments come from the <a href={ACADEMIC_SOURCE} className="underline underline-offset-2" target="_blank" rel="noopener">university website</a>. MSSN EKSU needs to supply faculty representatives who agree to be listed, and any group link its admin wants made public.</ConfirmNote>
      </div>
    </section>
  );
}
