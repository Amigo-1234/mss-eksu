import { contact } from "@/config/site";

/** Every request opens in the visitor's own app, already written. Nothing passes through this website. */
export const compose = (lines: (string | false | null | undefined)[]) => ["As-salamu alaykum.", ...lines.filter(Boolean)].join("\n\n");
export const whatsappTo = (text: string) => `${contact.whatsapp.href}?text=${encodeURIComponent(text)}`;
export const emailTo = (subject: string, text: string) => `${contact.email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
export const introduce = (department?: string | null, level?: number | null) =>
  compose([`I am a student${department ? ` in ${department}` : ""}${level ? `, ${level} level` : ""}. Could you connect me with other Muslim students${department ? " in my department" : ""}?`]);
