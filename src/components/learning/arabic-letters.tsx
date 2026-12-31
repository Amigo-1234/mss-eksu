"use client";
import { useState } from "react";
import { forms, letters, vowels, type Letter } from "@/data/arabic";
import { cn } from "@/lib/utils";
import { ArchOutline } from "@/components/ornament/arch";
import { Button } from "@/components/ui/button";

export function LetterGrid() {
  const [at, setAt] = useState(1);
  const x = letters[at];
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
      <div dir="rtl" role="group" aria-label="The 28 letters" className="order-2 grid grid-cols-5 gap-2 sm:grid-cols-7 lg:order-1">
        {letters.map((l, i) => <button key={l.char} type="button" aria-pressed={i === at} aria-label={l.name} onClick={() => setAt(i)} lang="ar" className={cn("arabic grid aspect-square place-items-center rounded-2xl border text-4xl !leading-none transition-colors", i === at ? "border-emerald bg-emerald text-gold-light" : "border-line bg-white hover:border-forest")}>{l.char}</button>)}
      </div>
      <div aria-live="polite" className="order-1 lg:order-2">
        <div className="relative mx-auto flex aspect-[4/4.6] w-full max-w-[17rem] items-end justify-center text-gold">
          <div aria-hidden className="absolute inset-0 bg-sage" style={{ clipPath: "url(#arch)" }} /><ArchOutline className="inset-[4%] size-[92%]" />
          <span lang="ar" className="arabic relative pb-8 text-[8rem] !leading-none text-emerald">{x.char}</span>
        </div>
        <p className="display mt-5 text-center text-4xl">{x.name}</p><p className="mt-1 text-center text-lg text-muted">{x.sound}</p>
      </div>
      <div id="joining" className="order-3 lg:col-span-2">
        <h2 className="display text-title">How {x.name} joins</h2>
        <p className="mt-3 max-w-[56ch] text-lg text-muted">{x.joins ? "This letter holds hands on both sides." : "This letter joins only to the one before it. The next letter starts fresh."} Choose another letter above to compare.</p>
        <dl dir="rtl" className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">{forms(x).map((f) => <div key={f.label} className="rounded-2xl bg-sage p-5 text-center"><dd lang="ar" className="arabic text-6xl !leading-[1.7] text-emerald">{f.text}</dd><dt dir="ltr" className="text-sm font-semibold">{f.label}</dt></div>)}</dl>
      </div>
    </div>
  );
}

export function VowelRow() {
  return (
    <dl className="grid border-b border-line sm:grid-cols-2 sm:gap-x-14 lg:grid-cols-5 lg:gap-x-8 lg:border-b-0">
      {vowels.map((v) => <div key={v.name} className="border-t border-line py-5"><dd lang="ar" className="arabic text-7xl !leading-[1.6] text-emerald">{v.mark}</dd><dt className="mt-2 text-lg font-semibold">{v.name}: “{v.reads}”</dt><dd className="text-muted">{v.body}</dd></div>)}
    </dl>
  );
}

const ROUNDS = 10;
const shuffle = <T,>(a: T[]) => a.map((v) => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const deal = () => shuffle(letters).slice(0, ROUNDS).map((l) => ({ l, options: shuffle([l, ...shuffle(letters.filter((x) => x !== l)).slice(0, 3)]) }));

export function LetterPractice() {
  const [round, setRound] = useState<{ l: Letter; options: Letter[] }[] | null>(null);
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  if (!round) return <Button size="lg" onClick={() => { setRound(deal()); setAt(0); setPick(null); }}>Start ten letters</Button>;
  if (at >= ROUNDS) return <div role="status"><p className="display text-heading">That is all ten.</p><p className="mt-2 text-lg text-muted">Come back tomorrow and it will be easier.</p><Button className="mt-6" onClick={() => { setRound(deal()); setAt(0); setPick(null); }}>Another ten</Button></div>;
  const { l, options } = round[at];
  return (
    <div className="grid items-center gap-x-16 gap-y-8 md:grid-cols-[14rem_minmax(0,1fr)]">
      <p lang="ar" className="arabic grid aspect-square place-items-center rounded-[1.5rem] bg-emerald text-[8rem] !leading-none text-gold-light max-md:w-56">{l.char}</p>
      <div>
        <p className="text-muted">Letter {at + 1} of {ROUNDS}. What is it called?</p>
        <div className="mt-4 flex flex-wrap gap-2.5">{options.map((o) => <button key={o.char} type="button" disabled={!!pick} onClick={() => setPick(o.char)} className={cn("min-h-13 rounded-full border px-6 text-lg font-semibold transition-colors", pick && o.char === l.char ? "border-forest bg-forest text-white" : pick === o.char ? "border-laterite text-laterite" : "border-ink/30 bg-white enabled:hover:bg-sage")}>{o.name}</button>)}</div>
        <p role="status" className="mt-5 min-h-7 text-lg">{pick && (pick === l.char ? `Yes, ${l.name}.` : `This one is ${l.name}: ${l.sound}.`)}</p>
        {pick && <Button className="mt-3" autoFocus onClick={() => { setAt(at + 1); setPick(null); }}>{at + 1 === ROUNDS ? "Finish" : "Next letter"}</Button>}
      </div>
    </div>
  );
}
