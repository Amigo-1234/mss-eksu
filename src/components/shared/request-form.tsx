"use client";
import { useState } from "react";
import { Mail } from "lucide-react";
import { compose, emailTo, whatsappTo } from "@/lib/messages";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Chip, Field, fieldClass } from "@/components/ui/fields";

export interface RequestField { id: string; label: string; optional?: boolean; long?: boolean; hint?: string }
export interface RequestKind {
  id: string;
  label: string;
  /** What happens to this kind of message, in one or two plain sentences. */
  about: string;
  fields: RequestField[];
}

/**
 * Turns a few answers into a message in the visitor's own app. There is no
 * server, so nothing is submitted here and nothing typed is stored.
 */
export function RequestForm({ kinds, legend, initial }: { kinds: RequestKind[]; legend: string; initial?: string }) {
  const [id, setId] = useState(initial ?? kinds[0].id);
  const [values, setValues] = useState<Record<string, string>>({});
  const [tried, setTried] = useState(false);
  const kind = kinds.find((k) => k.id === id) ?? kinds[0];
  const get = (f: RequestField) => (values[f.id] ?? "").trim();
  const missing = kind.fields.filter((f) => !f.optional && !get(f));
  const text = compose([kind.label, kind.fields.filter(get).map((f) => `${f.label}: ${get(f)}`).join("\n")]);
  const send = (url: string) => {
    setTried(true);
    if (missing.length) return document.getElementById(`req-${missing[0].id}`)?.focus();
    window.open(url, "_blank", "noopener");
  };
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); send(whatsappTo(text)); }} className="space-y-6">
      {kinds.length > 1 && (
        <fieldset>
          <legend className="font-semibold">{legend}</legend>
          <div className="mt-3 flex flex-wrap gap-2">{kinds.map((k) => <Chip key={k.id} on={k.id === id} onClick={() => { setId(k.id); setTried(false); }}>{k.label}</Chip>)}</div>
        </fieldset>
      )}
      <p aria-live="polite" className="border-l-2 border-gold pl-4 text-muted">{kind.about}</p>
      {kind.fields.map((f) => {
        const bad = tried && !f.optional && !get(f);
        const shared = { id: `req-${f.id}`, value: values[f.id] ?? "", "aria-invalid": bad, "aria-describedby": bad ? `req-${f.id}-error` : undefined, className: `${fieldClass} aria-[invalid=true]:border-laterite` };
        const change = (v: string) => setValues((p) => ({ ...p, [f.id]: v }));
        return (
          <div key={f.id}>
            <Field label={f.label} optional={f.optional} hint={f.hint}>{f.long ? <textarea rows={5} {...shared} onChange={(e) => change(e.target.value)} /> : <input type="text" {...shared} onChange={(e) => change(e.target.value)} />}</Field>
            {bad && <p id={`req-${f.id}-error`} role="alert" className="mt-1.5 text-sm font-semibold text-laterite">Fill this in first.</p>}
          </div>
        );
      })}
      <div className="flex flex-col gap-3 sm:flex-row"><Button type="submit" size="lg"><WhatsAppIcon />Continue in WhatsApp</Button><Button variant="outline" size="lg" onClick={() => send(emailTo(kind.label, text))}><Mail aria-hidden />Continue in email</Button></div>
      <p className="text-sm text-muted">Your message opens in your own app. Nothing is sent until you press send there, and this website keeps no copy.</p>
    </form>
  );
}
