"use client";
import { Accordion as A } from "radix-ui";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = A.Root;
export function AccordionItem({ className, ...p }: React.ComponentProps<typeof A.Item>) {
  return <A.Item className={cn("border-b border-current/15", className)} {...p} />;
}
export function AccordionTrigger({ className, children, ...p }: React.ComponentProps<typeof A.Trigger>) {
  return (
    <A.Header asChild>
      <h3>
        <A.Trigger className={cn("group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold leading-snug", className)} {...p}>
          {children}
          <Plus aria-hidden className="size-5 shrink-0 opacity-60 transition-transform duration-400 ease-out-soft group-data-[state=open]:rotate-[135deg]" />
        </A.Trigger>
      </h3>
    </A.Header>
  );
}
export function AccordionContent({ className, children, ...p }: React.ComponentProps<typeof A.Content>) {
  return (
    <A.Content className="overflow-hidden data-[state=closed]:animate-[acc-up_.3s_var(--ease-out-soft)] data-[state=open]:animate-[acc-down_.4s_var(--ease-out-soft)]" {...p}>
      <div className={cn("max-w-[62ch] pb-6 opacity-85", className)}>{children}</div>
    </A.Content>
  );
}
