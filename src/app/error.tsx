"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <section className="shell flex min-h-[70vh] flex-col items-start justify-center py-20">
      <h1 className="display text-title">Something went wrong</h1>
      <p className="mt-5 max-w-[46ch] text-lg text-muted">The page could not be shown. Check your connection and try again.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Button onClick={() => retry()}>Try again</Button><Button asChild variant="outline"><Link href="/">Go to the homepage</Link></Button></div>
    </section>
  );
}
