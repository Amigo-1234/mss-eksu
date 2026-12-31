import Link from "next/link";
import type { FaqItem } from "@/types/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <Accordion type="single" collapsible className={className}>
      {items.map((f) => (
        <AccordionItem key={f.question} value={f.question}>
          <AccordionTrigger>{f.question}</AccordionTrigger>
          <AccordionContent>
            <p>{f.answer}</p>
            {f.href && <Link href={f.href} className="link-line mt-3 inline-block font-semibold">{f.linkLabel}</Link>}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
