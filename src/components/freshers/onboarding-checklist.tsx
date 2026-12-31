"use client";
import Link from "next/link";
import { Check } from "lucide-react";
import { checklist } from "@/data/freshers";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { cn } from "@/lib/utils";

const EMPTY: string[] = [];
const total = checklist.reduce((n, s) => n + s.steps.length, 0);

/** Progress fills an arcade: one arch for each step. */
export function OnboardingChecklist() {
  const [done, setDone] = useLocalStorage<string[]>("freshers-checklist", EMPTY);
  const count = done.length;
  return (
    <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="display text-title">Your first session, step by step</h2>
        <p className="mt-5 max-w-[40ch] text-lg text-muted">Tick things off as you go. Your list is saved on this device.</p>
        <div className="mt-8 flex max-w-sm gap-1.5" aria-hidden>
          {Array.from({ length: total }, (_, i) => <span key={i} style={{ clipPath: "url(#arch)" }} className={cn("h-12 flex-1 transition-colors duration-500", i < count ? "bg-gold" : "bg-sage-deep")} />)}
        </div>
        <p role="status" className="mt-4 font-semibold text-emerald">{count === total ? "All done. Now help the next fresher." : `${count} of ${total} done`}</p>
      </div>
      <div className="space-y-12">
        {checklist.map((stage) => (
          <fieldset key={stage.id}>
            <legend className="display mb-3 text-heading text-emerald">{stage.title}</legend>
            {stage.steps.map((s) => {
              const on = done.includes(s.id);
              return (
                <div key={s.id} className="flex flex-col gap-x-4 gap-y-1 border-t border-line py-5 last:border-b sm:flex-row">
                  <label className="flex flex-1 cursor-pointer gap-4">
                    <input type="checkbox" checked={on} onChange={() => setDone((p) => (p.includes(s.id) ? p.filter((x) => x !== s.id) : [...p, s.id]))} className="peer sr-only" />
                    <span aria-hidden className={cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-[3px] border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold", on ? "border-forest bg-forest text-white" : "border-ink/50")}>{on && <Check className="size-4 animate-[rise_.3s_var(--ease-out-soft)]" strokeWidth={3} />}</span>
                    <span><span className={cn("block text-lg font-semibold transition-colors", on && "text-muted line-through decoration-gold")}>{s.title}</span><span className="block text-muted">{s.body}</span></span>
                  </label>
                  {s.href && <Link href={s.href} className="link-line ml-11 self-start py-1.5 sm:ml-0 text-sm font-semibold text-emerald">{s.linkLabel}</Link>}
                </div>
              );
            })}
          </fieldset>
        ))}
      </div>
    </div>
  );
}
