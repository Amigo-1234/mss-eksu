import { weeklyProgrammes } from "@/data/weekly";
import { cn } from "@/lib/utils";

/** The fixed days of the week, set large so they can be read from a glance at a phone. */
export function WeeklySchedule({ as: H = "h3", className, compact }: { as?: "h2" | "h3"; className?: string; compact?: boolean }) {
  return (
    <ul className={cn("grid gap-x-16 sm:grid-cols-2", className)}>
      {weeklyProgrammes.map((w) => (
        <li key={w.id} className={cn("border-t border-line py-7", compact && "max-sm:py-4")}>
          <p className="font-semibold text-laterite">Every {w.day}</p>
          <H className={cn("display mt-1 text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-none text-emerald", compact && "max-sm:text-[1.6rem]")}>{w.title}</H>
          <p className={cn("mt-4 text-lg font-semibold", compact && "max-sm:mt-1.5 max-sm:text-base")}>{w.time}, {w.place}</p>
          <p className={cn("mt-1 max-w-[44ch] text-muted", compact && "max-sm:hidden")}>{w.body} {w.note}</p>
        </li>
      ))}
    </ul>
  );
}
