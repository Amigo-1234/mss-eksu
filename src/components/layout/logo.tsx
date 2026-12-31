import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** The original artwork, unaltered. It has a white background, so it always sits on white. */
export function Logo({ className, preload }: { className?: string; preload?: boolean }) {
  return (
    <Link href="/" aria-label="MSSN EKSU home" className={cn("inline-block shrink-0 bg-white", className)}>
      <Image {...site.logo} alt="Muslim Students' Society of Nigeria, Ekiti State University" unoptimized preload={preload} className="h-full w-auto" />
    </Link>
  );
}
