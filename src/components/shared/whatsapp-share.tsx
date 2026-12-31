"use client";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { whatsappShare } from "@/lib/utils";

export function WhatsAppShare({ text, path, label = "Share on WhatsApp", ...props }: { text: string; path: string; label?: string } & Omit<React.ComponentProps<typeof Button>, "children" | "onClick">) {
  return (
    <Button {...props} onClick={() => window.open(whatsappShare(`${text}\n${new URL(path, location.origin).href}`), "_blank", "noopener")}>
      <WhatsAppIcon />
      {label}
    </Button>
  );
}
