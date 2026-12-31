"use client";
import Link from "next/link";
import { Check } from "lucide-react";
import type { LearningPath } from "@/types/content";
import { useHydrated, useLocalStorage } from "@/hooks/use-local-storage";
import { cn } from "@/lib/utils";

const EMPTY: Record<string, string[]> = {};
const useProgress = () => useLocalStorage<Record<string, string[]>>("learning-progress", EMPTY);

export function PathSteps({ path }: { path: LearningPath }) {
  const [progress, set] = useProgress();
  const ready = useHydrated();
  const done = ready ? (progress[path.slug] ?? []) : [];
  const next = path.steps.find((s) => !done.includes(s.id));
  return (
    <div>
      <p role="status" className="text-lg font-semibold text-emerald">{done.length === path.steps.length ? "You have been through all of it. Going round again is how it stays." : `${done.length} of ${path.steps.length} done`}</p>
      <ol className="mt-6 border-b border-line">
        {path.steps.map((s, i) => {
          const on = done.includes(s.id);
          return (
            <li key={s.id} className={cn("flex items-center gap-5 border-t border-line py-4", s === next && "bg-sage/70 max-sm:-mx-5 max-sm:px-5 sm:-mx-5 sm:rounded-2xl sm:border-transparent sm:px-5")}>
              <button type="button" aria-pressed={on} onClick={() => set((p) => ({ ...p, [path.slug]: on ? done.filter((d) => d !== s.id) : [...done, s.id] }))} className={cn("display grid size-12 shrink-0 place-items-center rounded-full border text-xl transition-colors", on ? "border-forest bg-forest text-white" : "border-ink/35 bg-white hover:border-forest")}>{on ? <Check aria-hidden className="size-5" strokeWidth={3} /> : <span aria-hidden>{i + 1}</span>}<span className="sr-only">Mark {s.title} as {on ? "not done" : "done"}</span></button>
              <Link href={s.href} className="group min-w-0 flex-1 py-1"><span className="block text-lg font-semibold group-hover:text-forest">{s.title}</span><span className="block text-muted">{s.detail}</span></Link>
            </li>
          );
        })}
      </ol>
      {done.length > 0 && <button type="button" onClick={() => set((p) => ({ ...p, [path.slug]: [] }))} className="mt-5 min-h-11 text-muted underline underline-offset-4">Start again</button>}
    </div>
  );
}

/** "3 of 10", shown on a card once someone has begun. */
export function PathProgress({ slug, total }: { slug: string; total: number }) {
  const [progress] = useProgress();
  const n = useHydrated() ? (progress[slug]?.length ?? 0) : 0;
  return <span aria-hidden={!n} className="flex gap-1">{Array.from({ length: total }, (_, i) => <span key={i} style={{ clipPath: "url(#arch)" }} className={cn("h-6 w-[1.05rem]", i < n ? "bg-gold" : "bg-current/20")} />)}<span className="sr-only">{n ? `${n} of ${total} done` : ""}</span></span>;
}
