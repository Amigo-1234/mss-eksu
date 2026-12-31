import { ArchOutline } from "@/components/ornament/arch";
import { PRAYERS, prayerNames, type DayTimes, type PrayerId } from "@/lib/prayer";
import { formatTime } from "@/lib/dates";
import { cn } from "@/lib/utils";

/**
 * Five arches, one landscape. Each window looks out on the same range of Ekiti
 * hills under the sky of its own prayer.
 */
const sky: Record<PrayerId, { stops: string[]; far: string; near: string; ground: string }> = {
  fajr: { stops: ["#0f2238", "#3a5670", "#d7a27a"], far: "#2f4657", near: "#142a30", ground: "#3a211c" },
  dhuhr: { stops: ["#3c83ad", "#86bcd0", "#dcebe6"], far: "#6f9c97", near: "#2f6650", ground: "#b9562f" },
  asr: { stops: ["#5a93a4", "#b9c7a6", "#f0d596"], far: "#8c9a72", near: "#4b6238", ground: "#a94f2a" },
  maghrib: { stops: ["#3c1f45", "#b2482f", "#f2b45c"], far: "#7a3338", near: "#3a1a26", ground: "#571f1a" },
  isha: { stops: ["#060f1f", "#0f2539", "#28475a"], far: "#152c3b", near: "#081a20", ground: "#120f12" },
};
/** Sun or moon position inside each 100-unit window. */
const disc: Record<PrayerId, { x: number; y: number; r: number; fill: string }> = {
  fajr: { x: 66, y: 88, r: 5, fill: "#f6d2a4" },
  dhuhr: { x: 50, y: 34, r: 8, fill: "#fff6d8" },
  asr: { x: 34, y: 58, r: 8, fill: "#fff0bd" },
  maghrib: { x: 38, y: 87, r: 9, fill: "#ffd98a" },
  isha: { x: 62, y: 42, r: 6, fill: "#e8e6d4" },
};
const FAR = "M0 92C30 78 48 84 70 76S118 88 150 82 190 66 222 74 262 92 300 84 340 70 372 80 430 94 456 84 490 80 500 84V125H0Z";
const NEAR = "M0 104C22 98 44 88 66 94S104 108 134 104 176 90 204 98 250 110 282 104 322 92 350 100 402 110 432 102 478 98 500 104V125H0Z";
const STARS = [[16, 48], [30, 30], [44, 58], [78, 60], [84, 40], [54, 20], [24, 68], [70, 24]];

function Scene({ id, index }: { id: PrayerId; index: number }) {
  const s = sky[id];
  const d = disc[id];
  const x = index * 100;
  return (
    <svg viewBox={`${x} 0 100 125`} preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full" style={{ clipPath: "url(#arch)" }}>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.stops[0]} /><stop offset=".45" stopColor={s.stops[1]} /><stop offset=".78" stopColor={s.stops[2]} />
        </linearGradient>
      </defs>
      <rect x={x} width="100" height="125" fill={`url(#sky-${id})`} />
      {id === "isha" && STARS.map(([sx, sy]) => <circle key={`${sx}`} cx={x + sx} cy={sy} r=".8" fill="#fff" opacity=".7" />)}
      <circle cx={x + d.x} cy={d.y} r={d.r * 1.9} fill={d.fill} opacity=".16" />
      <circle cx={x + d.x} cy={d.y} r={d.r} fill={d.fill} />
      <path d={FAR} fill={s.far} /><path d={NEAR} fill={s.near} />
      <rect x={x} y="115" width="100" height="10" fill={s.ground} />
    </svg>
  );
}

export function PrayerArcade({ times, next, tomorrowFajr, className }: { times: DayTimes; next: PrayerId | null; tomorrowFajr?: Date | null; className?: string }) {
  return (
    <ol className={cn("grid grid-cols-5 gap-1.5 sm:gap-3 lg:gap-4", className)}>
      {PRAYERS.map((id, i) => {
        const isNext = next === id;
        const [clock, period] = formatTime(isNext && tomorrowFajr ? tomorrowFajr : times[id]).split(/\s/);
        return (
          <li key={id} aria-current={isNext ? "time" : undefined} className="text-center">
            <div className={cn("relative aspect-[4/5.6] transition-[transform,opacity] duration-700 ease-out-soft", isNext ? "-translate-y-1.5 sm:-translate-y-3" : next ? "opacity-80" : "")}>
              <Scene id={id} index={i} />
              <ArchOutline strokeWidth={isNext ? 2.5 : 1} className={isNext ? "text-gold" : "text-ink/25"} />
              {isNext && <ArchOutline className="-inset-1 size-[calc(100%+0.5rem)] text-gold/60 sm:-inset-2 sm:size-[calc(100%+1rem)]" />}
            </div>
            <p className={cn("mt-3 text-[0.8125rem] font-semibold leading-tight sm:text-base", isNext ? "text-emerald" : "text-ink/80")}>
              {prayerNames[id]}{isNext && <span className="sr-only"> (next prayer)</span>}
            </p>
            <p className="tabular-nums leading-tight">
              <span className="text-[1.05rem] font-medium sm:text-xl lg:text-2xl">{clock}</span>{" "}
              <span className="block text-xs text-muted sm:inline">{period.toLowerCase()}</span>
            </p>
          </li>
        );
      })}
    </ol>
  );
}
