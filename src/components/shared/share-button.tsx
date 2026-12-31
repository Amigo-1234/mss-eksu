"use client";
import { useState } from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copyText } from "./copy-button";

/** Uses the phone's own share sheet when it exists, and copies a link otherwise. */
export function ShareButton({ title, text, path, label = "Share", ...props }: { title: string; text?: string; path: string; label?: string } & Omit<React.ComponentProps<typeof Button>, "children" | "onClick" | "title">) {
  const [done, setDone] = useState(false);
  return (
    <Button
      {...props}
      onClick={async () => {
        const url = new URL(path, location.origin).href;
        if (navigator.share) {
          await navigator.share({ title, text, url }).catch(() => {});
        } else if (await copyText([text, url].filter(Boolean).join("\n"))) {
          setDone(true);
          setTimeout(() => setDone(false), 2200);
        }
      }}
    >
      <Share2 aria-hidden />
      <span aria-live="polite">{done ? "Link copied" : label}</span>
    </Button>
  );
}
