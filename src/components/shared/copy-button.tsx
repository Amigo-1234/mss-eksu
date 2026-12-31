"use client";
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older Android browsers and in-app webviews.
    const t = document.createElement("textarea");
    t.value = text;
    t.style.cssText = "position:fixed;opacity:0";
    document.body.append(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  }
}

export function CopyButton({ text, label, copiedLabel = "Copied", ...props }: { text: string; label: string; copiedLabel?: string } & Omit<React.ComponentProps<typeof Button>, "children" | "onClick">) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2200);
    return () => clearTimeout(t);
  }, [state]);
  return (
    <Button {...props} onClick={async () => setState((await copyText(text)) ? "ok" : "fail")}>
      {state === "ok" ? <Check aria-hidden className="animate-[rise_.35s_var(--ease-out-soft)]" /> : <Copy aria-hidden />}
      <span aria-live="polite">{state === "ok" ? copiedLabel : state === "fail" ? "Copy failed" : label}</span>
    </Button>
  );
}
