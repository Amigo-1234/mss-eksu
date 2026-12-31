"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Mail } from "lucide-react";
import { compose, emailTo, whatsappTo } from "@/lib/messages";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";

const topics = { general: "General enquiry", freshers: "I'm new to EKSU", welfare: "Welfare", academic: "Academic support", volunteer: "Volunteering", giving: "Giving", history: "Branch history", media: "Photos or recordings", sponsor: "Sponsorship", alumni: "Alumni", classes: "Arabic, Qur'an or Tajweed class", press: "Writing for the website" };
type Topic = keyof typeof topics;
const field = "mt-1.5 block min-h-12 w-full rounded-[3px] border border-ink/50 bg-white px-4 py-2.5 text-base";

/** There is no server yet, so the message opens in the visitor's own app. */
export function MessageComposer() {
  const asked = useSearchParams().get("topic");
  const [topic, setTopic] = useState<Topic | null>(null);
  const current: Topic = topic ?? (asked && asked in topics ? (asked as Topic) : "general");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);
  const missing = !message.trim();
  const text = compose([message.trim(), `${name.trim() ? `${name.trim()}\n` : ""}Topic: ${topics[current]}`]);
  const send = (url: string) => {
    setTried(true);
    if (missing) return document.getElementById("message")?.focus();
    window.open(url, "_blank", "noopener");
  };
  return (
    <form onSubmit={(e) => { e.preventDefault(); send(whatsappTo(text)); }} noValidate className="space-y-5">
      <NativeSelect label="What is it about?" value={current} onChange={(e) => setTopic(e.target.value as Topic)}>{Object.entries(topics).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</NativeSelect>
      {current === "welfare" && <p className="border-l-2 border-gold pl-4 text-muted">Share only what you are comfortable with. You can leave your name out and just ask to talk.</p>}
      <label className="block"><span className="text-sm font-semibold">Your name <span className="font-normal text-muted">(optional)</span></span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} /></label>
      <label className="block"><span className="text-sm font-semibold">Your message</span><textarea id="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={tried && missing} aria-describedby="message-error" className={field} /></label>
      <p id="message-error" role="alert" className="!mt-2 text-sm font-semibold text-laterite empty:hidden">{tried && missing ? "Write a short message first." : ""}</p>
      <div className="flex flex-col gap-3 sm:flex-row"><Button type="submit" size="lg"><WhatsAppIcon />Continue in WhatsApp</Button><Button variant="outline" size="lg" onClick={() => send(emailTo(topics[current], text))}><Mail aria-hidden />Continue in email</Button></div>
      <p className="text-sm text-muted">Your message opens in your own app, ready for you to send. This website does not keep a copy.</p>
    </form>
  );
}
