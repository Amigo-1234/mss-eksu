"use client";
import { useState } from "react";
import { socialLinks } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/fields";

const audiences = {
  student: { label: "A student", gets: "This week's classes, changes of venue, deadlines and one reminder." },
  alumni: { label: "An alumnus", gets: "News of the branch, students looking for a mentor and how gifts were used." },
  visitor: { label: "A friend or parent", gets: "Stories from campus and the dates of open programmes." },
} as const;

/** Shows what is planned. It takes no address, because there is nowhere safe to keep one yet. */
export function NewsletterPanel() {
  const [who, setWho] = useState<keyof typeof audiences>("student");
  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
      <div><h2 className="display text-title">A letter worth opening</h2><p className="mt-5 max-w-[42ch] text-lg text-ivory/85">A short newsletter is planned. Sign-up is not open, so we are not asking for your email.</p></div>
      <div>
        <fieldset><legend className="font-semibold">I am</legend><div className="mt-3 flex flex-wrap gap-2">{(Object.keys(audiences) as (keyof typeof audiences)[]).map((k) => <Chip key={k} on={who === k} onClick={() => setWho(k)} className={who === k ? "border-gold-light bg-gold-light text-emerald-dark" : "border-ivory/40 bg-transparent hover:border-ivory hover:bg-white/10"}>{audiences[k].label}</Chip>)}</div></fieldset>
        <p aria-live="polite" className="display mt-7 max-w-[26ch] text-heading">{audiences[who].gets}</p>
        <div className="mt-7">{socialLinks.map((s) => <Button key={s.href} asChild variant="outline"><a href={s.href} target="_blank" rel="noopener">Follow on {s.label} for now</a></Button>)}</div>
      </div>
    </div>
  );
}
