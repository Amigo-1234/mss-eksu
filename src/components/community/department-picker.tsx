"use client";
import { useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import type { AcademicLevel } from "@/types/content";
import { departmentCount } from "@/data/communities";
import { faculties, findDepartment, levelsFor } from "@/data/faculties";
import { matches } from "@/lib/match";
import { cn, plural } from "@/lib/utils";
import { Chip, SearchField } from "@/components/ui/fields";

export interface Academic { faculty: string | null; department: string | null; level: AcademicLevel | null }
const row = "flex min-h-14 w-full items-center justify-between gap-4 border-b border-line px-4 py-2.5 text-left transition-colors last:border-b-0 hover:bg-sage";

/** Type a department, or open a faculty and choose from its list. The level is kept only if the new department has it. */
export function DepartmentPicker({ value, onChange }: { value: Academic; onChange: (v: Academic) => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(value.department ? null : value.faculty);
  const { faculty, department } = findDepartment(value.faculty, value.department);
  const shown = faculties.find((f) => f.id === open);

  const choose = (f: string, d: string) => {
    const years = findDepartment(f, d).department?.years ?? 6;
    onChange({ faculty: f, department: d, level: levelsFor(years).find((l) => l === value.level) ?? null });
    setQuery("");
    setOpen(null);
  };
  const found = query.trim() ? faculties.flatMap((f) => f.departments.filter((d) => matches(query, d.name, f.shortName)).map((d) => ({ f, d }))) : [];

  if (department && faculty) {
    return (
      <div className="space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl bg-emerald p-5 text-ivory">
          <p><span className="display block text-2xl leading-tight">{department.name}</span><span className="text-ivory/75">{faculty.name}</span></p>
          <button type="button" onClick={() => { setOpen(faculty.id); onChange({ faculty: null, department: null, level: value.level }); }} className="min-h-11 font-semibold text-gold-light underline underline-offset-4">Change<span className="sr-only"> department</span></button>
        </div>
        <fieldset>
          <legend className="font-semibold">Your level</legend>
          <div className="mt-3 flex flex-wrap gap-2">{levelsFor(department.years).map((l) => <Chip key={l} on={value.level === l} onClick={() => onChange({ ...value, level: value.level === l ? null : l })}>{l}</Chip>)}</div>
        </fieldset>
      </div>
    );
  }
  return (
    <div>
      <SearchField label="Search departments" placeholder={`Search ${departmentCount} departments`} value={query} onChange={(e) => setQuery(e.target.value)} />
      <p role="status" className="sr-only">{query && `${found.length} departments found`}</p>
      <div className="mt-3 max-h-[23rem] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white">
        {query.trim() ? (
          found.length ? found.map(({ f, d }) => <button key={d.id} type="button" className={row} onClick={() => choose(f.id, d.id)}><span><span className="block font-semibold">{d.name}</span><span className="block text-sm text-muted">{f.shortName}</span></span></button>)
            : <p className="p-5 text-muted">No department matches “{query}”. Clear the box to browse by faculty.</p>
        ) : shown ? (
          <>
            <button type="button" className={cn(row, "sticky top-0 justify-start bg-sage font-semibold text-emerald")} onClick={() => setOpen(null)}><ArrowLeft aria-hidden className="size-4" />{shown.shortName}<span className="sr-only">, back to all faculties</span></button>
            {shown.departments.map((d) => <button key={d.id} type="button" className={row} onClick={() => choose(shown.id, d.id)}>{d.name}</button>)}
          </>
        ) : faculties.map((f) => <button key={f.id} type="button" className={row} onClick={() => setOpen(f.id)}><span><span className="block font-semibold">{f.shortName}</span><span className="block text-sm text-muted">{plural(f.departments.length, "department")}</span></span><ChevronRight aria-hidden className="size-4 shrink-0 text-gold" /></button>)}
      </div>
    </div>
  );
}
