"use client";
import { Plus, Trash2 } from "lucide-react";
import { degreeClasses, gradeScale } from "@/config/academics";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Button } from "@/components/ui/button";

interface Course { id: number; code: string; units: string; grade: string }
const START: Course[] = [1, 2, 3, 4].map((id) => ({ id, code: "", units: "", grade: "" }));
const input = "min-h-12 w-full rounded-[3px] border border-ink/50 bg-white px-3 text-base";

export function GpaCalculator() {
  const [courses, set] = useLocalStorage<Course[]>("gpa", START);
  const update = (id: number, patch: Partial<Course>) => set(courses.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  const counted = courses.filter((c) => Number(c.units) > 0 && c.grade);
  const units = counted.reduce((n, c) => n + Number(c.units), 0);
  const points = counted.reduce((n, c) => n + Number(c.units) * (gradeScale.find((g) => g.grade === c.grade)?.points ?? 0), 0);
  const gpa = units ? points / units : null;
  const band = gpa === null ? null : degreeClasses.find((d) => Number(gpa.toFixed(2)) >= d.min)?.label ?? "Below a pass";
  return (
    <div className="grid border border-line bg-white lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="p-4 xs:p-5 sm:p-8">
        <div aria-hidden className="grid grid-cols-[minmax(0,1fr)_3.25rem_4.25rem_2.5rem] xs:grid-cols-[minmax(0,1fr)_4.5rem_5rem_2.75rem] gap-2 pb-2 text-sm font-semibold sm:gap-3"><span>Course</span><span>Units</span><span>Grade</span></div>
        <ul className="space-y-2">
          {courses.map((c, i) => (
            <li key={c.id} className="grid grid-cols-[minmax(0,1fr)_3.25rem_4.25rem_2.5rem] xs:grid-cols-[minmax(0,1fr)_4.5rem_5rem_2.75rem] gap-2 sm:gap-3">
              <input aria-label={`Course ${i + 1} code`} value={c.code} maxLength={14} onChange={(e) => update(c.id, { code: e.target.value })} placeholder="GST 111" className={input} />
              <input aria-label={`Course ${i + 1} units`} value={c.units} inputMode="numeric" maxLength={2} onChange={(e) => update(c.id, { units: e.target.value.replace(/\D/g, "") })} placeholder="2" className={input} />
              <select aria-label={`Course ${i + 1} grade`} value={c.grade} onChange={(e) => update(c.id, { grade: e.target.value })} className={input}><option value="">–</option>{gradeScale.map((g) => <option key={g.grade}>{g.grade}</option>)}</select>
              <button type="button" aria-label={`Remove course ${i + 1}`} disabled={courses.length === 1} onClick={() => set(courses.filter((x) => x.id !== c.id))} className="grid min-h-12 place-items-center text-muted hover:text-laterite disabled:opacity-30"><Trash2 aria-hidden className="size-[1.1rem]" /></button>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="outline" size="sm" onClick={() => set([...courses, { id: Math.max(0, ...courses.map((c) => c.id)) + 1, code: "", units: "", grade: "" }])}><Plus aria-hidden />Add course</Button>
          <Button variant="quiet" size="sm" onClick={() => set(START)}>Clear all</Button>
        </div>
      </div>
      <div aria-live="polite" className="flex flex-col justify-between gap-8 bg-emerald p-6 text-ivory sm:p-8">
        <div><p className="text-gold-light">Your GPA</p><p className="display mt-2 text-[5.5rem] leading-[0.85] tabular-nums">{gpa === null ? "0.00" : gpa.toFixed(2)}</p><p className="mt-4 font-semibold">{band ?? "Add units and grades to begin"}</p></div>
        <p className="text-sm text-ivory/75">{units ? `${points} points over ${units} units. ` : ""}Five-point scale, A = 5. Check your department&apos;s handbook for the scale it uses.</p>
      </div>
    </div>
  );
}
