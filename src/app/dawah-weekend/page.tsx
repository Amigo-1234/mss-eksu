import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { dawahWeekend as c } from "@/data/campaign";
import { memoryLane, surahs } from "@/lib/content";
import { naira } from "@/lib/utils";
import { contact } from "@/config/site";
import { Rosette } from "@/components/ornament/rosette";
import { ArchOutline } from "@/components/ornament/arch";
import { MemoryLane } from "@/components/campaign/memory-lane";
import { SharePanel } from "@/components/campaign/share-panel";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { Faq } from "@/components/shared/faq";
import { ShareButton } from "@/components/shared/share-button";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";

const description = `${c.session} ${c.name}. Theme: ${c.theme}. Memory Lane: ${c.memoryLane.label}. Join the 1K Challenge.`;
export const metadata: Metadata = {
  title: `${c.name} ${c.session}: ${c.theme}`,
  description,
  openGraph: { title: `${c.name}: ${c.theme}`, description, images: [{ url: "/og/dawah-weekend.jpg", width: 1200, height: 630, alt: `${c.name} ${c.session}: ${c.theme}` }] },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function DawahWeekendPage() {
  const luqman = surahs[c.memoryLane.surah - 1];
  return (
    <div className="bg-cream">
      <section className="relative isolate overflow-clip bg-burgundy text-cream">
        <Rosette animate={false} className="settle absolute left-1/2 top-1/2 -z-10 w-[max(56rem,88%)] -translate-x-1/2 -translate-y-1/2 text-champagne/25 [mask-image:radial-gradient(closest-side,transparent_36%,#000_78%)] max-sm:[mask-image:radial-gradient(closest-side,transparent_22%,#000_60%)]" />
        <div className="shell flex min-h-[min(44rem,82svh)] flex-col items-center justify-center py-16 text-center">
          <p className="rise text-lg font-semibold text-champagne">{c.session} {c.name}</p>
          <h1 className="display mt-6 text-[clamp(2.9rem,1rem+9.4vw,10rem)] leading-[0.86]">
            <span className="line-up"><span style={d(80)}>Didactic</span></span>
            <span className="line-up"><span style={d(200)} className="text-champagne">Perspicacity</span></span>
          </h1>
          <p className="rise mt-7 max-w-[40ch] text-lg text-cream/85" style={d(360)}>{c.tagline}</p>
          <div className="rise mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={d(460)}>
            <Button asChild size="lg" className="bg-champagne text-burgundy-dark hover:bg-cream"><a href="#challenge">Take the 1K Challenge</a></Button>
            <ShareButton size="lg" variant="outline" className="bg-burgundy" title={`${c.name}: ${c.theme}`} text={description} path="/dawah-weekend" label="Share this page" />
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="shell section grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 className="display text-title text-burgundy">A weekend for learning, and for inviting</h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            {c.intro.map((p) => <p key={p} className="max-w-[60ch]">{p}</p>)}
            <p className="max-w-[60ch] border-l border-wine/50 pl-5 text-base text-wine">{c.themeGloss}</p>
            <dl className="grid grid-cols-2 gap-x-8 border-y border-burgundy/20 text-base sm:max-w-md">
              <div className="py-4"><dt className="text-sm text-ink/70">Date</dt><dd className="font-semibold">{c.schedule.date ?? "To be announced"}</dd></div>
              <div className="py-4"><dt className="text-sm text-ink/70">Venue</dt><dd className="font-semibold">{c.schedule.venue ?? "To be announced"}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-burgundy-dark text-cream">
        <div className="shell section grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <h2 id="competitions" className="display text-title text-champagne">Two ways to compete</h2>
          <ul className="border-b border-champagne/35">{c.competitions.map((x) => <li key={x.title} className="border-t border-champagne/35 py-7"><h3 className="display text-[clamp(1.9rem,1.4rem+1.8vw,3rem)] leading-tight">{x.title}</h3><p className="mt-2 text-lg text-cream/80">{x.body}</p></li>)}</ul>
        </div>
      </section>

      <section id="memory-lane" className="border-t border-burgundy/15 bg-white">
        <div className="shell section grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="relative hidden aspect-[4/5] w-60 text-wine lg:block">
              <ArchOutline animate="scroll" strokeWidth={0.8} /><ArchOutline className="inset-[6%] size-[88%] opacity-50" />
              <p lang="ar" dir="rtl" className="arabic absolute inset-x-0 top-[44%] text-center text-6xl !leading-[1.6] text-burgundy">{luqman.arabicName}</p>
            </div>
            <h2 className="display text-title text-burgundy lg:mt-9">Memory Lane</h2>
            <p className="mt-3 text-xl font-semibold">{c.memoryLane.label}</p>
            <p className="mt-4 max-w-[40ch] text-ink/80">Luqman speaks to his son about faith, gratitude to parents, prayer, patience and humility.</p>
            <Link href="/resources/quran/31#ayah-13" className="link-line mt-5 inline-block py-1 font-semibold text-wine">Read the whole surah</Link>
            <p className="mt-6 text-sm text-ink/70">Translation: M. M. Pickthall</p>
          </div>
          <MemoryLane verses={memoryLane.verses} />
        </div>
      </section>

      <section id="challenge" className="relative isolate overflow-clip bg-burgundy text-cream">
        <div aria-hidden className="arcade-edge text-white" />
        <div aria-hidden className="khatam absolute inset-0 -z-10 text-champagne/[0.07]" />
        <div className="shell section grid gap-x-20 gap-y-14 lg:grid-cols-2">
          <div>
            <h2 className="display text-[clamp(4rem,2rem+9vw,9rem)] leading-[0.85]">1K<span className="block text-[0.52em] leading-[1.05] text-champagne">Challenge</span></h2>
            <ol className="mt-10">
              {c.challenge.steps.map((s) => <li key={s.title} className="border-t border-champagne/35 py-6"><h3 className="display text-[1.9rem] leading-tight">{s.title}</h3><p className="mt-1.5 max-w-[46ch] text-cream/85">{s.body}</p></li>)}
            </ol>
          </div>
          <div className="lg:pt-6"><SharePanel /></div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="shell section">
          <div className="grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <div><h2 className="text-lg font-semibold text-wine">Fundraising budget</h2><p className="display mt-3 text-[clamp(3.4rem,1.6rem+8vw,8rem)] leading-[0.9] text-burgundy">{naira(c.budget)}</p></div>
            <div className="text-ink/85">
              <p className="max-w-[46ch] text-lg">This is what the programme is planned to need. It is not a record of what has been raised.</p>
              <p className="mt-4 max-w-[46ch]">Giving through this website is not open yet. It will start only when the executives confirm the account and approve it.</p>
              <Link href="/donate?campaign=dawah-weekend" className="link-line mt-4 inline-block py-1 font-semibold text-wine">See how giving will work</Link>
            </div>
          </div>
          <div className="mt-16 grid gap-x-20 gap-y-12 border-t border-burgundy/20 pt-12 md:grid-cols-2 md:pt-16">
            <div>
              <h2 id="registration" className="display text-heading text-burgundy">Registration</h2>
              <dl className="mt-5 max-w-[28rem] border-b border-burgundy/20">
                <div className="flex items-baseline justify-between gap-6 border-t border-burgundy/20 py-4"><dt><span className="font-semibold">Early bird</span><span className="block text-sm text-ink/75">Until {c.fees.earlyBird.until}</span></dt><dd className="display text-[2.4rem] leading-none text-burgundy">{naira(c.fees.earlyBird.amount)}</dd></div>
                <div className="flex items-baseline justify-between gap-6 border-t border-burgundy/20 py-4"><dt><span className="font-semibold">Late bird</span><span className="block text-sm text-ink/75">From {c.fees.lateBird.from}</span></dt><dd className="display text-[2.4rem] leading-none text-burgundy">{naira(c.fees.lateBird.amount)}</dd></div>
              </dl>
              {c.registrationUrl && <Button asChild variant="wine" size="lg" className="mt-6"><a href={c.registrationUrl} target="_blank" rel="noopener">Register on Google Forms<ArrowUpRight aria-hidden /></a></Button>}
              <ConfirmNote className="mt-5">This is the form behind the flyers&apos; QR code. MSSN EKSU has not yet confirmed its payment details to us. Please check with the Society before you send any money.</ConfirmNote>
            </div>
            <div>
              <h2 className="display text-heading text-burgundy">Questions about the weekend</h2>
              <p className="mt-3 max-w-[46ch] text-ink/85">Speak to MSSN EKSU directly.</p>
              <div className="mt-5 flex flex-wrap gap-3"><Button asChild variant="wine"><a href={contact.whatsapp.href}><WhatsAppIcon />WhatsApp</a></Button><Button asChild variant="outline"><Link href="/contact">Other ways to reach us</Link></Button></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-burgundy/15 bg-white">
        <div className="shell section grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <h2 className="display text-title text-burgundy">Common questions</h2>
          <Faq items={c.faq} />
        </div>
      </section>
    </div>
  );
}
