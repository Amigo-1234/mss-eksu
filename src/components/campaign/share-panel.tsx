"use client";
import { useState } from "react";
import { dawahWeekend as c } from "@/data/campaign";
import { CopyButton } from "@/components/shared/copy-button";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";

/** The message is editable, so an invitation can sound like the person sending it. */
export function SharePanel() {
  const [name, setName] = useState("");
  const text = `${name.trim() ? `Salaam ${name.trim()}, ` : "Salaam alaykum. "}${c.challenge.message}`;
  return (
    <div className="border border-champagne/40 bg-burgundy-dark p-6 sm:p-9">
      <label htmlFor="friend" className="font-semibold text-champagne">Who will you invite?</label>
      <input id="friend" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="off" placeholder="Their first name" className="mt-2 block min-h-12 w-full border-b border-champagne/50 bg-transparent text-lg text-cream outline-none placeholder:text-cream/50 focus:border-champagne" />
      <p aria-live="polite" className="display mt-7 text-[1.5rem] leading-[1.28] text-cream">{text}</p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <WhatsAppShare text={text} path="/dawah-weekend" label="Send on WhatsApp" className="bg-champagne text-burgundy-dark hover:bg-cream" />
        <CopyButton text={text} label="Copy message" variant="outline" className="text-cream" />
      </div>
    </div>
  );
}
