import { weeklyProgrammes } from "@/data/weekly";
import { cn } from "@/lib/utils";

/** The fixed days of the week, set large so they can be read from a glance at a phone. */
export function WeeklySchedule({ as: H = "h3", className }: { as?: "h2" | "h3"; className?: string }) {
  return (
    <ul className={cn("grid gap-x-16 sm:grid-cols-2", className)}>
      {weeklyProgrammes.map((w) => (
        <li key={w.id} className="border-t border-line py-7">
          <p className="font-semibold text-laterite">Every {w.day}</p>
          <H className="display mt-1 text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-none text-emerald">{w.title}</H>
          <p className="mt-4 text-lg font-semibold">{w.time}, {w.place}</p>
          <p className="mt-1 max-w-[44ch] text-muted">{w.body} {w.note}</p>
        </li>
      ))}
    </ul>
  );
}
