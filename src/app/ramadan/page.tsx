import type { Metadata } from "next";
import Link from "next/link";
import { FastingTimes, QuranTracker } from "@/components/ramadan/ramadan-tools";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { Button } from "@/components/ui/button";
import { ramadan } from "@/data/ramadan";
import { juz } from "@/data/juz";
import { getNow, surahs } from "@/lib/content";
import { addDays, dayToDate, formatDate, hijri, lagosDay } from "@/lib/dates";

export const metadata: Metadata = { title: "Ramadan", description: "Fasting times for Ado-Ekiti, a Qur'an reading tracker and, once announced, MSSN EKSU's Ramadan programme." };

/** First day of the configured Ramadan on the calculated calendar. Real months begin with the moon. */
function calculatedStart(from: string, year: number) {
  let day = from;
  for (let i = 0; i < 800; i++, day = addDays(day, 1)) { const h = hijri(day); if (h.year === year && h.month === 9) return addDays(day, 1 - h.day); if (h.year > year || (h.year === year && h.month > 9)) return null; }
  return null;
}
const stars = [[8, 22, 3], [17, 62, 2], [28, 14, 2], [39, 40, 3], [52, 18, 2], [61, 66, 2], [72, 30, 2], [90, 58, 3], [95, 16, 2], [46, 80, 2]];

export default async function RamadanPage() {
  const now = await getNow();
  const estimate = ramadan.startDate ?? calculatedStart(lagosDay(new Date(now)), ramadan.hijriYear);
  const official = ramadan.announced && !!ramadan.startDate;
  const names = Object.fromEntries(juz.map(([s]) => [s, surahs[s - 1].name]));
  const programme = ([
    ["Tafsir", ramadan.tafsir && `${ramadan.tafsir.when}, ${ramadan.tafsir.where}, with ${ramadan.tafsir.teacher}`],
    ["Community iftar", ramadan.iftar && `${ramadan.iftar.when}, ${ramadan.iftar.where}. ${ramadan.iftar.howToJoin}`],
    ["I'tikaf", ramadan.itikaf && `${ramadan.itikaf.where}. ${ramadan.itikaf.howToRegister}`],
    ["Eid", ramadan.eid && `${ramadan.eid.date}, ${ramadan.eid.time}, ${ramadan.eid.venue}`],
  ] as [string, string | null][]).filter(([, v]) => v);
  return (
    <div className="bg-[#061c22] text-ivory">
      <section className="relative isolate overflow-clip bg-[linear-gradient(#04141b,#0a2c2f)]">
        <div aria-hidden className="absolute inset-0 -z-10">
          {stars.map(([x, y, r]) => <span key={`${x}-${y}`} className="absolute rounded-full bg-gold-light/80" style={{ left: `${x}%`, top: `${y}%`, width: r, height: r }} />)}
          <svg viewBox="0 0 100 100" className="absolute right-[6%] top-[9%] w-[clamp(6rem,20vw,17rem)] text-gold-light"><path fill="currentColor" d="M62 6a46 46 0 1 0 32 66A38 38 0 1 1 62 6Z" /></svg>
          <div className="arcade-edge absolute inset-x-0 bottom-0 rotate-180 text-[#061c22]" />
        </div>
        <div className="shell pb-28 pt-44 md:pb-36 md:pt-40">
          <h1 className="display rise text-[clamp(3.6rem,2rem+8vw,8.5rem)] leading-[0.9]">Ramadan</h1>
          <p className="rise mt-7 max-w-[46ch] text-lg leading-relaxed text-ivory/85" style={{ "--d": "90ms" } as React.CSSProperties}>
            {official ? `Ramadan ${ramadan.hijriYear} began on ${formatDate(dayToDate(ramadan.startDate!))}.` : estimate ? `Calculated calendars place the first day of Ramadan ${ramadan.hijriYear} near ${formatDate(dayToDate(estimate))}. The real day follows the moon and the official announcement, so treat everything dated here as a guide.` : "The dates for the next Ramadan have not been worked out yet. The reading tracker below is useful at any time of year."}
          </p>
        </div>
      </section>

      {programme.length > 0 && official && <section className="shell pt-20"><h2 className="display text-title">With MSSN EKSU</h2><dl className="mt-8 divide-y divide-white/12 border-y border-white/12">{programme.map(([k, v]) => <div key={k} className="grid gap-x-10 py-5 sm:grid-cols-[14rem_minmax(0,1fr)]"><dt className="display text-2xl text-gold-light">{k}</dt><dd className="text-lg">{v}</dd></div>)}</dl></section>}

      <section className="shell section"><h2 className="display text-title">Read the Qur&apos;an</h2><p className="mb-10 mt-4 max-w-[54ch] text-lg text-ivory/80">Thirty parts, at your own pace, in any month. Light one when you finish it.</p><QuranTracker names={names} /></section>

      {estimate && (
        <section className="bg-white/[0.04]"><div className="shell section grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div><h2 className="display text-title">Fasting times</h2><p className="mt-5 max-w-[42ch] text-lg text-ivory/80">Calculated for Ado-Ekiti{official ? "" : ", from the calculated first day"}. They use the settings on your <Link href="/prayer-times" className="link-line font-semibold text-gold-light">prayer times</Link> page. Leave a few minutes on either side.</p></div>
          <FastingTimes start={estimate} renderedAt={now} />
        </div></section>
      )}

      <section className="shell section grid gap-x-20 gap-y-12 md:grid-cols-2">
        <div><h2 className="display text-heading">Get ready now</h2><ul className="mt-5 divide-y divide-white/12 border-y border-white/12">
          {[["Learn the short surahs you will want in prayer", "/resources/paths/short-surahs"], ["Make morning and evening adhkar a habit", "/resources/adhkar"], ["Know the nearest place for the night prayer", "/prayer-locations"]].map(([t, h]) => <li key={h}><Link href={h} className="block py-4 text-lg hover:text-gold-light">{t}</Link></li>)}
        </ul><p className="mt-5 text-ivory/75">Ill, travelling, pregnant or unsure whether you should fast? Ask a scholar and your doctor, not a website. <Link href="/ask-mssn" className="link-line font-semibold text-gold-light">Send a question</Link></p></div>
        <div>{!official && <><h2 className="display text-heading">What MSSN EKSU will add</h2><p className="mt-4 max-w-[48ch] text-lg text-ivory/80">Tafsir, community iftar, i&apos;tikaf and Eid details appear on this page after they are announced. We will not guess them.</p></>}<p className="mt-6 max-w-[48ch] text-ivory/80">Feeding fasting students takes money and hands.</p><div className="mt-4 flex flex-wrap gap-3"><Button asChild variant="gold"><Link href="/donate">How to give</Link></Button><Button asChild variant="outline"><Link href="/contact?topic=volunteer">Help with iftar</Link></Button></div>
          <ConfirmNote className="mt-10">The start of Ramadan, tafsir teacher and times, iftar arrangements, i&apos;tikaf and the Eid ground.</ConfirmNote></div>
      </section>
    </div>
  );
}
