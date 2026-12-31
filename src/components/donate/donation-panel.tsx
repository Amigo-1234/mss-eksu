"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Lock } from "lucide-react";
import { donationCampaigns } from "@/data/donations";
import { donations } from "@/config/site";
import { cn, naira } from "@/lib/utils";
import { CopyButton } from "@/components/shared/copy-button";
import { Button } from "@/components/ui/button";

export function DonationPanel() {
  const requested = useSearchParams().get("campaign");
  const [chosen, setChosen] = useState<string | null>(null);
  const campaign = donationCampaigns.find((c) => c.id === (chosen ?? requested)) ?? donationCampaigns[0];
  const [amount, setAmount] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const value = custom ? Number(custom) : amount;
  const low = value !== null && campaign.minimum !== null && value < campaign.minimum;
  const { account, live } = donations;
  return (
    <div className="grid border border-line bg-white shadow-lift lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="p-5 sm:p-10">
        <fieldset>
          <legend className="display text-heading">What would you like to support?</legend>
          <div className="mt-5 border-b border-line">
            {donationCampaigns.map((c) => (
              <label key={c.id} className="flex cursor-pointer gap-4 border-t border-line py-4">
                <input type="radio" name="campaign" checked={c.id === campaign.id} onChange={() => { setChosen(c.id); setAmount(null); }} className="mt-1.5 size-5 shrink-0 accent-forest" />
                <span><span className="block text-lg font-semibold">{c.title}</span><span className={cn("block text-muted", c.id !== campaign.id && "hidden sm:block")}>{c.purpose}</span>{c.id === campaign.id && c.budget !== null && <span className="mt-1 block text-sm">Published budget: <strong>{naira(c.budget)}</strong>. This is not the amount raised.</span>}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-10">
          <legend className="display text-heading">How much?</legend>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {campaign.suggestedAmounts.map((a) => <button key={a} type="button" aria-pressed={!custom && amount === a} onClick={() => { setAmount(a); setCustom(""); }} className={cn("min-h-14 rounded-[3px] border text-lg font-semibold tabular-nums transition-colors", !custom && amount === a ? "border-emerald bg-emerald text-white" : "border-ink/40 hover:border-ink")}>{naira(a)}</button>)}
          </div>
          <label className="mt-4 block"><span className="text-sm font-semibold">Another amount</span>
            <span className="mt-1.5 flex min-h-14 items-center rounded-[3px] border border-ink/50 focus-within:border-emerald"><span aria-hidden className="pl-4 text-lg text-muted">₦</span><input inputMode="numeric" value={custom ? Number(custom).toLocaleString("en-NG") : ""} onChange={(e) => setCustom(e.target.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 9))} aria-describedby="amount-note" className="min-h-13 w-full bg-transparent px-3 text-lg tabular-nums outline-none" /></span>
          </label>
          <p id="amount-note" aria-live="polite" className="mt-2 min-h-6 text-sm text-laterite">{low && `The 1K Challenge starts at ${naira(campaign.minimum!)}. Any gift is still welcome.`}</p>
        </fieldset>
      </div>
      <div className="relative isolate flex flex-col bg-emerald p-6 text-ivory sm:p-10">
        <div aria-hidden className="khatam absolute inset-0 -z-10 text-gold/[0.09]" />
        <p className="text-ivory/75">{campaign.title}</p>
        <p aria-live="polite" className="display mt-1 text-[clamp(2.8rem,2rem+2.5vw,4.2rem)] leading-none text-gold-light">{value ? naira(value) : "Your gift"}</p>
        <h2 className="mt-9 font-semibold">Bank transfer</h2>
        <dl className="mt-3 divide-y divide-ivory/20 border-y border-ivory/20">
          {[["Bank", account.bank], ["Account name", account.accountName], ["Account number", account.accountNumber]].map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-4 py-3"><dt className="text-sm text-ivory/75">{k}</dt><dd className={cn("text-lg font-semibold", k === "Account number" && "tabular-nums tracking-wide")}>{v}</dd></div>)}
        </dl>
        {live ? <CopyButton variant="gold" className="mt-6" text={account.accountNumber} label="Copy account number" /> : (
          <>
            <Button variant="gold" className="mt-6" disabled><Lock aria-hidden />Copy account number</Button>
            <p className="mt-5 border-l-2 border-gold pl-4 leading-relaxed"><strong>Giving is not open yet. Please do not send money.</strong> These details are shown so the executives can check them. Copying is switched off until they confirm the account.</p>
          </>
        )}
        <p className="mt-auto pt-9 text-sm text-ivory/75">Need help? <Link href="/contact?topic=giving" className="font-semibold underline underline-offset-4">Contact us</Link></p>
      </div>
    </div>
  );
}
