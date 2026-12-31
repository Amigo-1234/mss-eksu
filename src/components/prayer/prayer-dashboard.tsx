"use client";
import { useMemo } from "react";
import { Printer } from "lucide-react";
import { calculationMethods, prayerConfig, type MethodId, type PrayerSettings } from "@/config/prayer";
import { usePrayerSettings } from "@/hooks/use-prayer-settings";
import { addDays, dayToDate, formatDate, formatMonth, formatParts, formatTime, HIJRI_MONTHS } from "@/lib/dates";
import { dayTimes, PRAYERS, prayerNames } from "@/lib/prayer";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { cn } from "@/lib/utils";
import { NextPrayer } from "./next-prayer";
import { PrayerArcade } from "./prayer-arcade";
import { useToday } from "./today-section";
import { IslamicCalendar } from "./islamic-calendar";

export function PrayerDashboard({ renderedAt }: { renderedAt: string }) {
  const { now, base, iso, times, info, hijriDate, settings } = useToday(renderedAt);
  return (
    <>
      <section className="bg-ivory">
        <div className="shell pb-16 pt-12 md:pb-24 md:pt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <h1 className="text-lg font-semibold text-emerald">Prayer times in {prayerConfig.location.name}</h1>
            <p className="text-muted">{formatDate(base)}, {hijriDate.day} {hijriDate.monthName} {hijriDate.year}</p>
          </div>
          <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-end">
            <div><NextPrayer info={info} now={now} /><p className="mt-5 text-sm text-muted">Sunrise {formatTime(times.sunrise).toLowerCase()}. Fajr ends at sunrise.</p></div>
            <PrayerArcade times={times} next={info?.next.id ?? null} tomorrowFajr={info?.next.tomorrow ? info.next.at : null} />
          </div>
        </div>
      </section>

      <section className="no-print bg-sage">
        <div className="shell grid gap-x-16 gap-y-8 py-12 md:grid-cols-2 md:py-16">
          <div><h2 className="display text-heading">Calculated times</h2><p className="mt-3 max-w-[50ch] text-ink/85">Worked out from the position of the sun over {prayerConfig.location.name}. Use them to know when each prayer&apos;s time begins.</p></div>
          <div>
            <h2 className="display text-heading">Congregational times</h2>
            <p className="mt-3 max-w-[50ch] text-ink/85">{prayerConfig.congregation ? "Set by the mosque." : "The official jama'ah and Jumu'ah timetable has not been supplied. It will appear here, separately, once MSSN EKSU provides it."}</p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell section">
          <MonthTable iso={iso} settings={settings} />
        </div>
      </section>
      <section className="no-print border-t border-line bg-ivory">
        <div className="shell section grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <IslamicCalendar today={iso} adjustment={settings.hijriAdjustment} />
          <Settings />
        </div>
      </section>
    </>
  );
}

function MonthTable({ iso, settings }: { iso: string; settings: PrayerSettings }) {
  const month = iso.slice(0, 7);
  const rows = useMemo(() => {
    const [y, m] = month.split("-").map(Number);
    return Array.from({ length: new Date(Date.UTC(y, m, 0)).getUTCDate() }, (_, i) => {
      const day = addDays(`${month}-01`, i);
      return { day, times: dayTimes(day, settings) };
    });
  }, [month, settings]);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 className="display text-title">{formatMonth(dayToDate(iso))}</h2>
        <Button variant="outline" size="sm" className="no-print" onClick={() => window.print()}><Printer aria-hidden />Print or save as PDF</Button>
      </div>
      <p className="mt-3 text-sm text-muted">{calculationMethods[settings.method]} method. Asr: {settings.asr === "hanafi" ? "Hanafi" : "standard"}. Calculated times, not a mosque timetable.</p>
      <table className="mt-8 w-full table-fixed border-collapse text-center text-[0.8125rem] tabular-nums sm:text-base">
        <thead className="sticky top-0 bg-white">
          <tr className="border-b-2 border-emerald">
            <th scope="col" className="w-[18%] py-3 text-left font-semibold">Day</th>
            {PRAYERS.map((p) => <th key={p} scope="col" className="py-3 font-semibold">{prayerNames[p]}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ day, times }) => {
            const p = formatParts(dayToDate(day));
            const today = day === iso;
            return (
              <tr key={day} aria-current={today ? "date" : undefined} className={cn("border-b border-line", today && "bg-emerald font-semibold text-white", p.weekday === "Fri" && !today && "bg-sage/70")}>
                <th scope="row" className="py-2.5 pl-2 text-left font-semibold">{p.day} <span className="font-normal opacity-75">{p.weekday}</span></th>
                {PRAYERS.map((id) => <td key={id} className="py-2.5">{formatTime(times[id]).replace(/\s?[AP]M/, "")}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-muted">Fajr times are am. All others are pm. Fridays are shaded.</p>
    </>
  );
}

function Settings() {
  const [settings, set] = usePrayerSettings();
  return (
    <div>
      <h2 className="display text-heading">Your settings</h2>
      <p className="mt-3 max-w-[44ch] text-muted">Saved on this device and used everywhere on the website.</p>
      <div className="mt-7 space-y-5">
        <NativeSelect label="Calculation method" value={settings.method} onChange={(e) => set({ ...settings, method: e.target.value as MethodId })}>
          {Object.entries(calculationMethods).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </NativeSelect>
        <NativeSelect label="Asr" value={settings.asr} onChange={(e) => set({ ...settings, asr: e.target.value as PrayerSettings["asr"] })}>
          <option value="standard">Standard (Maliki, Shafi&apos;i, Hanbali)</option><option value="hanafi">Hanafi (later)</option>
        </NativeSelect>
        <NativeSelect label="Hijri date adjustment" value={settings.hijriAdjustment} onChange={(e) => set({ ...settings, hijriAdjustment: Number(e.target.value) })}>
          {[-2, -1, 0, 1, 2].map((n) => <option key={n} value={n}>{n === 0 ? "No change" : `${n > 0 ? "+" : "−"}${Math.abs(n)} ${Math.abs(n) === 1 ? "day" : "days"}`}</option>)}
        </NativeSelect>
        <Button variant="quiet" size="sm" className="text-emerald" onClick={() => set(prayerConfig.defaults)}>Reset to default</Button>
      </div>
      <p className="mt-6 max-w-[46ch] text-sm text-muted">Use the adjustment when {HIJRI_MONTHS[8]} or another month is announced a day earlier or later than calculated.</p>
    </div>
  );
}
