import { Mail, Phone } from "lucide-react";
import { contact, socialLinks } from "@/config/site";
import { socialIcons, WhatsAppIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

const ways = [
  { ...contact.phone, Icon: Phone },
  { ...contact.whatsapp, Icon: WhatsAppIcon },
  { ...contact.email, Icon: Mail },
  ...socialLinks.map((s) => ({ label: s.label, value: s.handle, href: s.href, Icon: socialIcons[s.network] })),
];

/** Every way to reach the Society, each marked by its own icon. */
export function ContactList({ className, itemClassName, iconClassName, valueClassName }: { className?: string; itemClassName?: string; iconClassName?: string; valueClassName?: string }) {
  return (
    <ul className={className}>
      {ways.map(({ label, value, href, Icon }) => (
        <li key={label} className={itemClassName}>
          <a href={href} rel="noopener" className="group/way inline-flex max-w-full items-center gap-3.5">
            <span className={cn("grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300", iconClassName)}><Icon aria-hidden className="size-[1.15rem]" /></span>
            <span className={cn("min-w-0 break-words", valueClassName)}><span className="sr-only">{label}: </span>{value}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
