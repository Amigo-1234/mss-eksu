"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { site } from "@/config/site";
import { academicResources } from "@/data/academic-resources";
import { communityFor } from "@/data/communities";
import { findDepartment } from "@/data/faculties";
import { campus, photos } from "@/data/images";
import { interests } from "@/data/interests";
import { prayerLocations } from "@/data/locations";
import { weeklyProgrammes } from "@/data/weekly";
import { useMssn } from "@/hooks/use-mssn";
import { useNow } from "@/hooks/use-now";
import { usePrayerSettings } from "@/hooks/use-prayer-settings";
import { formatTime, lagosDay, nextWeekday, relativeDay } from "@/lib/dates";
import { introduce, whatsappTo } from "@/lib/messages";
import { prayerNames, prayerNow } from "@/lib/prayer";
import { emptyPreferences, type MssnPreferences } from "@/lib/preferences";
import { cn, lowerFirst } from "@/lib/utils";
import { DepartmentPicker } from "@/components/community/department-picker";
import { ArchOutline } from "@/components/ornament/arch";
import { ContactList } from "@/components/shared/contact-list";
import { PhotoCredit } from "@/components/shared/photo";
import { SaveIcon } from "@/components/resources/save-button";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/fields";

const STEPS = ["Welcome", "MSSN", "Your course", "Your people", "Prayer", "Studies", "Interests", "Welfare", "Keep in touch", "Your plan"] as const;
const TITLES = [
  "Assalamu Alaikum. Welcome to Ekiti State University.", "You already have a community here", "Where will you be studying?", "People who share your classes", "Where you will pray",
  "Help with your studies", "What would you like to do?", "If things get hard", "Keep in touch", "Your first weeks at EKSU",
];
const SCENES = [campus.gate, photos.hero, campus.building, photos.congregation, photos.arcade, campus.library, photos.banner, photos.congregation, photos.hero, campus.gate];

const list = "border-y border-line [&>li]:border-t [&>li]:border-line [&>li:first-child]:border-t-0";

export function FreshersJourney() {
  const { prefs, update, ready, saved } = useMssn();
  const now = useNow();
  const [settings] = usePrayerSettings();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [draft, setDraft] = useState<MssnPreferences>(emptyPreferences);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"next" | "back">("next");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const keep = choice ?? saved;
  const p = keep ? prefs : draft;
  const set = useCallback((patch: Partial<MssnPreferences>) => (keep ? update(patch) : setDraft((d) => ({ ...d, ...patch }))), [keep, update]);
  const { faculty, department } = findDepartment(p.faculty, p.department);
  const last = STEPS.length - 1;

  const go = useCallback((to: number) => {
    const next = Math.min(last, Math.max(0, to));
    if (next === step) return;
    moved.current = true;
    setDir(next > step ? "next" : "back");
    setStep(next);
    set({ step: next, ...(next === last && { finished: true }) });
  }, [step, last, set]);

  // Move the reader to the new step, but never on first load.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
    if (moved.current) document.getElementById("journey")?.scrollIntoView({ block: "start" });
  }, [step]);

  const toggleKeep = () => {
    if (keep) {
      setDraft({ ...prefs, step });
      try { localStorage.removeItem("mssn:my-mssn"); } catch { /* Storage is blocked. */ }
      window.dispatchEvent(new Event("mssn:storage"));
    } else update({ ...draft, step });
    setChoice(!keep);
  };
  const restart = () => {
    set(emptyPreferences);
    go(0);
  };

  const today = lagosDay(now ?? new Date(0));
  const prayer = now ? prayerNow(now, settings) : null;
  const scene = SCENES[step];
  const people = faculty ? communityFor(faculty.id, department?.id) : null;
  const helpful = academicResources.filter((r) => (faculty ? r.faculties?.includes(faculty.id) : !r.faculties) && (!r.levels || !p.level || r.levels.includes(p.level))).slice(0, 3);
  const place = prayerLocations.find((l) => l.id === p.place);
  const resume = step === 0 && ready && saved && prefs.step > 0 && choice === null;

  return (
    <section
      id="journey" aria-label="Freshers' journey" className="relative isolate scroll-mt-0 overflow-clip bg-ivory"
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest("input, textarea, select")) return;
        if (e.key === "ArrowRight") go(step + 1);
        if (e.key === "ArrowLeft") go(step - 1);
      }}
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2.2) go(step + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="shell grid gap-x-16 gap-y-6 pb-8 pt-6 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pb-10 lg:pt-12">
        <div className="relative max-lg:hidden">
          <div className="sticky top-28 mx-auto max-w-[26rem]">
            <div className="relative aspect-[4/5] max-h-[calc(100svh-13rem)] text-gold">
              <div className="absolute inset-0 overflow-hidden bg-emerald" style={{ clipPath: "url(#arch)" }}>
                {SCENES.map((s, i) => i <= step && SCENES.indexOf(s) === i ? (
                  <Image key={s.src} src={s.src} alt="" fill sizes="26rem" preload={i === 0} className={cn("object-cover transition-opacity duration-700", scene === s ? "opacity-100" : "opacity-0")} />
                ) : null)}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-emerald-dark/85 to-transparent" />
              </div>
              <ArchOutline className="-inset-3 size-[calc(100%+1.5rem)]" />
              <p aria-hidden className="display absolute bottom-6 left-8 text-6xl text-gold-light">{step + 1}<span className="text-2xl text-ivory/75"> of {STEPS.length}</span></p>
            </div>
            <p className="mt-6 text-[0.8125rem] text-muted">{scene.caption} <PhotoCredit photo={scene} /></p>
          </div>
        </div>

        <div className="flex flex-col">
          <nav aria-label="Steps">
            <ol className="flex gap-1.5">
              {STEPS.map((s, i) => (
                <li key={s} className="flex-1">
                  <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} aria-label={`Step ${i + 1}: ${s}`} title={s} className="group flex h-12 w-full items-end lg:h-14">
                    <span style={{ clipPath: "url(#arch)" }} className={cn("block w-full transition-[height,background-color] duration-500 ease-out-soft", i === step ? "h-full bg-gold" : i < step ? "h-[70%] bg-forest" : "h-[70%] bg-sage-deep group-hover:bg-gold-light")} />
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-2 flex items-center justify-between text-sm text-muted"><p role="status">Step {step + 1} of {STEPS.length}: {STEPS[step]}</p>{step < last && step > 0 && <button type="button" onClick={() => go(last)} className="min-h-11 underline underline-offset-4">Skip to the end</button>}</div>
          </nav>

          <div key={step} className="flex-1 pb-10 pt-6 lg:pt-10" style={{ animation: `step-${dir} .5s var(--ease-out-soft)` }}>
            {step === 0 && (
              <div className="relative mb-7 aspect-[16/9] overflow-hidden rounded-[1.25rem] lg:hidden"><Image src={campus.gate.src} alt={campus.gate.alt} fill preload sizes="100vw" className="object-cover object-[47%_50%]" /></div>
            )}
            {step === 0
              ? <h1 ref={heading} tabIndex={-1} className="display max-w-[17ch] text-title text-emerald outline-none">{TITLES[0]}</h1>
              : <h2 ref={heading} tabIndex={-1} className="display max-w-[18ch] text-title text-emerald outline-none">{TITLES[step]}</h2>}

            {step === 0 && (
              <div className="mt-6 max-w-[54ch]">
                <p className="text-lg leading-relaxed text-muted">The first weeks can feel big and noisy. In about four minutes this will show you where to pray, who to ask and what to do first.</p>
                <label className="mt-8 flex cursor-pointer gap-4 rounded-2xl border border-line bg-white p-5">
                  <input type="checkbox" role="switch" checked={ready && keep} onChange={toggleKeep} className="peer sr-only" />
                  <span aria-hidden className="relative mt-0.5 h-7 w-12 shrink-0 rounded-full bg-ink/25 transition-colors after:absolute after:left-1 after:top-1 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-forest peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold" />
                  <span><span className="block font-semibold">Remember my answers on this device</span><span className="mt-1 block text-sm leading-relaxed text-muted">Keeps your department, level, interests and prayer place in this browser so you can come back to them. They are never sent to MSSN EKSU or anyone else. Leave it off on a shared phone.</span></span>
                </label>
              </div>
            )}

            {step === 1 && (
              <div className="mt-6 max-w-[58ch]">
                <p className="text-lg leading-relaxed text-muted">MSSN is the Muslim Students&apos; Society of Nigeria. It began in Lagos in 1954 and has branches across the country. MSSN EKSU is ours.</p>
                <ul className={cn(list, "mt-7")}>
                  {[["We pray together", "At the Mini Masjid and the Central Mosque, between lectures."], ["We learn together", "Usrah Class is every Sunday at 9:30 am. Sisters' Circle is every Thursday after Zuhr."], ["We look out for one another", "With notes, advice, a meal or someone to talk to."]].map(([t, b]) => <li key={t} className="py-4"><p className="text-lg font-semibold">{t}</p><p className="text-muted">{b}</p></li>)}
                </ul>
                <p className="mt-6 text-muted">You do not have to be very religious to come. Everyone here is still learning. <Link href="/about" className="link-line font-semibold text-emerald">Read our story</Link></p>
              </div>
            )}

            {step === 2 && (
              <div className="mt-6 max-w-[40rem]">
                <p className="mb-6 text-lg text-muted">This lets us show what is useful for your course. Skip it if you are not sure yet.</p>
                <DepartmentPicker value={p} onChange={set} />
              </div>
            )}

            {step === 3 && (
              <div className="mt-6 max-w-[58ch]">
                {people?.representatives.length ? (
                  <ul className={list}>{people.representatives.map((r) => <li key={r.name} className="py-4"><p className="font-semibold">{r.name}</p><p className="text-muted">{r.role}</p></li>)}</ul>
                ) : (
                  <>
                    <p className="text-lg leading-relaxed text-muted">{department ? `We do not have a named contact for ${department.name} yet.` : "Contacts for each department have not been published yet."} Send this message and someone from MSSN EKSU can introduce you to students {department ? "in your department" : "on your course"}.</p>
                    <blockquote className="mt-6 whitespace-pre-line rounded-2xl rounded-bl-sm bg-sage p-5">{introduce(department?.name, p.level)}</blockquote>
                    <Button asChild className="mt-5"><a href={whatsappTo(introduce(department?.name, p.level))} target="_blank" rel="noopener"><WhatsAppIcon />Open in WhatsApp</a></Button>
                  </>
                )}
                <p className="mt-7 border-t border-line pt-5 text-muted">The surest way is to come to a class and sit next to someone. Then come back the next week.</p>
              </div>
            )}

            {step === 4 && (
              <div className="mt-6 max-w-[40rem]">
                <p className="text-lg text-muted">{prayer ? <>Next is <strong className="font-semibold text-ink">{prayerNames[prayer.next.id]}</strong> at {formatTime(prayer.next.at).toLowerCase()}{prayer.next.tomorrow && " tomorrow"}, calculated for Ado-Ekiti. </> : ""}Pick the place you expect to use most.</p>
                <div className="mt-6 grid gap-3">
                  {prayerLocations.filter((l) => l.area === "On campus").map((l) => {
                    const on = p.place === l.id;
                    return (
                      <button key={l.id} type="button" aria-pressed={on} onClick={() => set({ place: on ? null : l.id })} className={cn("flex items-start justify-between gap-5 rounded-2xl border p-5 text-left transition-colors", on ? "border-emerald bg-emerald text-ivory" : "border-line bg-white hover:border-forest")}>
                        <span><span className="display block text-2xl">{l.name}</span><span className={cn("mt-1 block", on ? "text-ivory/80" : "text-muted")}>{l.directions}</span></span>
                        <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center rounded-full border", on ? "border-gold bg-gold text-emerald-dark" : "border-ink/30")}>{on && <Check className="size-4" strokeWidth={3} />}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-5 text-muted">Jumu&apos;ah and jama&apos;ah times have not been supplied yet, so ask when you get there. <Link href="/prayer-locations" className="link-line font-semibold text-emerald">All prayer places</Link></p>
              </div>
            )}

            {step === 5 && (
              <div className="mt-6 max-w-[58ch]">
                <p className="text-lg text-muted">{faculty ? `Free and useful for ${faculty.shortName}:` : "Free and useful in any course:"}</p>
                <ul className={cn(list, "mt-5")}>
                  {helpful.map((r) => (
                    <li key={r.id} className="flex items-start justify-between gap-4 py-4">
                      <a href={r.href} target="_blank" rel="noopener" className="group"><span className="text-lg font-semibold group-hover:text-forest">{r.title}</span><span className="block text-muted">{r.summary}</span></a>
                      <SaveIcon item={{ id: `res-${r.id}`, kind: "resource", title: r.title, excerpt: r.summary, href: r.href }} />
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3"><Button asChild variant="outline" size="sm"><Link href="/academic-support#gpa">GPA calculator</Link></Button><Button asChild variant="outline" size="sm"><Link href="/academic-support#ask">Ask for a tutorial</Link></Button></div>
              </div>
            )}

            {step === 6 && (
              <div className="mt-6 max-w-[42rem]">
                <p className="text-lg text-muted">Choose as many as you like. We will point you to one thing for each.</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {interests.map((i) => { const on = p.interests.includes(i.id); return <Chip key={i.id} on={on} className="min-h-13 px-6 text-lg" onClick={() => set({ interests: on ? p.interests.filter((x) => x !== i.id) : [...p.interests, i.id] })}>{on && <Check aria-hidden className="size-4 text-gold-light" />}{i.label}</Chip>; })}
                </div>
              </div>
            )}

            {step === 7 && (
              <div className="mt-6 max-w-[58ch]">
                <p className="text-lg leading-relaxed text-muted">Money runs out, rooms fall through, homesickness is real. Tell someone early. It is what the Society is for.</p>
                <ul className={cn(list, "mt-6")}>{["Food, fees or somewhere to stay", "Illness, or a loss at home", "Feeling low, or alone", "A problem with a course or a lecturer"].map((t) => <li key={t} className="py-3 text-lg">{t}</li>)}</ul>
                <div className="mt-6 flex flex-wrap gap-3"><Button asChild variant="outline" size="sm"><Link href="/welfare">How to ask for help</Link></Button><Button asChild variant="outline" size="sm"><Link href="/ask-mssn">Ask a question</Link></Button></div>
              </div>
            )}

            {step === 8 && (
              <div className="mt-6 max-w-[40rem]">
                <p className="text-lg text-muted">Two fixed points in the week. Save them, and they will be on your page.</p>
                <ul className={cn(list, "mt-5")}>
                  {weeklyProgrammes.map((w) => (
                    <li key={w.id} className="flex items-center justify-between gap-4 py-4">
                      <span><span className="text-lg font-semibold">{w.title}</span><span className="block text-muted">{w.day}s, {lowerFirst(w.time)}, {w.place}{w.note?.startsWith("Sisters") ? ". Sisters only" : ""}</span></span>
                      <SaveIcon item={{ id: `weekly-${w.id}`, kind: "programme", title: w.title, excerpt: `${w.day}s, ${lowerFirst(w.time)}, ${w.place}`, href: w.href }} />
                    </li>
                  ))}
                </ul>
                <ContactList className="mt-6" itemClassName="py-2" iconClassName="bg-sage text-emerald" />
              </div>
            )}

            {step === 9 && (
              <div className="mt-6 max-w-[42rem]">
                <p className="text-lg text-muted">{department ? `${department.name}${p.level ? `, ${p.level} level` : ""}. ` : ""}Here is what to do first, in order.</p>
                <ol className={cn(list, "mt-6")}>
                  {[
                    { t: place ? `Pray at the ${place.name}` : "Find a place to pray", b: place?.directions ?? "The Mini Masjid is opposite the Engineering lecture theatre.", href: "/prayer-locations", l: "Prayer places" },
                    ...weeklyProgrammes.slice(0, 1).map((w) => ({ t: `Come to ${w.title}`, b: `${now ? relativeDay(nextWeekday(today, w.weekday), today) : w.day}, ${w.time}, ${w.place}`, href: "/events", l: "See the calendar" })),
                    { t: department ? `Say salaam to people in ${department.name}` : "Say salaam to MSSN EKSU", b: "One message is enough to start.", href: "/community", l: "Find your community" },
                    ...interests.filter((i) => p.interests.includes(i.id)).slice(0, 4).map((i) => ({ t: i.label, b: i.hint, href: i.href, l: i.linkLabel })),
                  ].map((x, i) => (
                    <li key={x.t} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 py-4">
                      <span aria-hidden className="display text-3xl leading-none text-gold-ink">{i + 1}</span>
                      <span><span className="block text-lg font-semibold leading-snug">{x.t}</span><span className="block text-muted">{x.b}</span><Link href={x.href} className="link-line mt-1 inline-block py-1 font-semibold text-emerald">{x.l}</Link></span>
                    </li>
                  ))}
                </ol>
                {ready && (keep
                  ? <div className="mt-7"><Button asChild size="lg"><Link href="/my-mssn">Open My MSSN<ArrowRight aria-hidden /></Link></Button><p className="mt-3 text-sm text-muted">Your answers are kept on this device. You can change or clear them there.</p></div>
                  : <div className="mt-7"><Button size="lg" onClick={toggleKeep}>Keep this on my device</Button><p className="mt-3 text-sm text-muted">Nothing has been saved. If you close this page your answers are gone.</p></div>)}
              </div>
            )}
          </div>

          <div className="sticky bottom-[var(--dock)] z-20 -mx-5 flex items-center gap-3 border-t border-line bg-ivory/95 px-5 py-3 backdrop-blur-sm lg:static lg:mx-0 lg:border-t-0 lg:bg-transparent lg:px-0">
            {step > 0 && <Button variant="outline" onClick={() => go(step - 1)}><ArrowLeft aria-hidden />Back</Button>}
            {step === 0 && resume && <Button onClick={() => go(prefs.step)}>Continue at step {prefs.step + 1}<ArrowRight aria-hidden /></Button>}
            {step < last && <Button variant={resume ? "outline" : "emerald"} onClick={() => (resume ? (set({ ...emptyPreferences }), go(1)) : go(step + 1))}>{step === 0 ? (resume ? "Start again" : "Begin") : "Next"}{!resume && <ArrowRight aria-hidden />}</Button>}
            {step === last && <Button variant="outline" onClick={restart}><RotateCcw aria-hidden />Start again</Button>}
          </div>
        </div>
      </div>
      {site.preview && step === 2 && <p className="shell pb-8 text-[0.8125rem] text-muted"><strong className="font-semibold">To confirm:</strong> the list of departments comes from the university&apos;s own website, read in December 2026.</p>}
    </section>
  );
}
