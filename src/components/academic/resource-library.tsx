"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { AcademicResource } from "@/types/content";
import { faculties, findDepartment } from "@/data/faculties";
import { useMssn } from "@/hooks/use-mssn";
import { matches } from "@/lib/match";
import { plural } from "@/lib/utils";
import { SaveIcon } from "@/components/resources/save-button";
import { Chip, ChipRow, SearchField } from "@/components/ui/fields";

const unique = <T,>(a: (T | undefined)[]) => [...new Set(a.filter((x): x is T => x !== undefined))];

/** Filters for level, semester and course code appear by themselves once a resource carries them. */
export function ResourceLibrary({ items }: { items: AcademicResource[] }) {
  const asked = useSearchParams().get("q") ?? "";
  const { prefs, ready } = useMssn();
  const [typed, setTyped] = useState<string | null>(null);
  const [type, setType] = useState<string>("All");
  const [picked, setPicked] = useState<string | null>(null);
  const [semester, setSemester] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const query = typed ?? asked;
  const own = ready ? prefs.faculty : null;
  // A search looks everywhere. Otherwise the visitor's own faculty comes first.
  const faculty = picked ?? (query ? "all" : (own ?? "all"));
  const { department } = findDepartment(prefs.faculty, prefs.department);
  const types = unique(items.map((i) => i.type));
  const semesters = unique(items.map((i) => i.semester));
  const shown = items.filter((i) =>
    (type === "All" || i.type === type) && (faculty === "all" || !i.faculties || i.faculties.includes(faculty)) && (!semester || i.semester === semester) &&
    (!i.departments || faculty === "all" || !department || i.departments.includes(department.id)) && matches(query, i.title, i.summary, i.type, i.courseCode, ...(i.levels ?? []).map(String)));
  const visible = all || query ? shown : shown.slice(0, 8);
  return (
    <div>
      <SearchField label="Search by title, subject or course code" value={query} onChange={(e) => setTyped(e.target.value)} />
      <ChipRow label="Type" className="mt-4"><Chip on={type === "All"} onClick={() => setType("All")}>Everything</Chip>{types.map((t) => <Chip key={t} on={type === t} onClick={() => setType(t)}>{t}</Chip>)}{semesters.map((s) => <Chip key={s} on={semester === s} onClick={() => setSemester(semester === s ? null : s)}>{s} semester</Chip>)}</ChipRow>
      <ChipRow label="Faculty" className="mt-2"><Chip on={faculty === "all"} onClick={() => setPicked("all")}>All faculties</Chip>{faculties.map((f) => <Chip key={f.id} on={faculty === f.id} onClick={() => setPicked(f.id)}>{f.shortName}</Chip>)}</ChipRow>
      <p role="status" className="mt-5 text-sm text-muted">{plural(shown.length, "resource")}{own && faculty === own && !picked ? ", starting with your faculty" : ""}</p>
      <ul className="mt-3 grid border-b border-line md:grid-cols-2 md:gap-x-14">
        {visible.map((r) => (
          <li key={r.id} className="flex items-start justify-between gap-5 border-t border-line py-5">
            <a href={r.href} target="_blank" rel="noopener" className="group min-w-0">
              <span className="text-sm font-semibold text-laterite">{r.type}{r.courseCode && `, ${r.courseCode}`}</span>
              <span className="mt-0.5 flex items-center gap-1.5 text-lg font-semibold transition-colors group-hover:text-forest">{r.title}<ArrowUpRight aria-hidden className="size-4 shrink-0 text-gold" /></span>
              <span className="mt-1 block text-muted">{r.summary}</span><span className="mt-1.5 block text-sm">{r.access}</span>
            </a>
            <SaveIcon item={{ id: `res-${r.id}`, kind: "resource", title: r.title, excerpt: r.summary, href: r.href }} />
          </li>
        ))}
      </ul>
      {!shown.length && <p className="py-8 text-lg text-muted">Nothing matches that yet. Try a broader word, or ask for it below.</p>}
      {visible.length < shown.length && <button type="button" onClick={() => setAll(true)} className="mt-5 min-h-11 font-semibold text-emerald underline underline-offset-4">Show all {shown.length}</button>}
    </div>
  );
}
