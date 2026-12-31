"use client";
import { countdown, prayerNames, type PrayerNow } from "@/lib/prayer";
import { formatTime } from "@/lib/dates";

const pad = (n: number) => String(n).padStart(2, "0");

export function NextPrayer({ info, now }: { info: PrayerNow | null; now: Date | null }) {
  const left = info && now ? countdown(info.next.at, now) : null;
  return (
    <div>
      <p className="text-muted">Next prayer</p>
      <p className="display mt-1 text-[clamp(3rem,2rem+4vw,5.25rem)] leading-[0.95] text-emerald">{info ? prayerNames[info.next.id] : <span className="opacity-30">…</span>}</p>
      <p className="mt-3 flex items-baseline gap-3 tabular-nums" role="timer" aria-live="off">
        <span className="text-3xl font-semibold tracking-tight sm:text-4xl">{left ? `${pad(left.h)}:${pad(left.m)}:${pad(left.s)}` : "--:--:--"}</span>
        <span className="text-muted">{info ? `${info.next.tomorrow ? "tomorrow " : ""}at ${formatTime(info.next.at).toLowerCase()}` : "calculating"}</span>
      </p>
    </div>
  );
}
