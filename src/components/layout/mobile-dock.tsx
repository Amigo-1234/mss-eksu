"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bookmark, House, LayoutGrid, MoonStar, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "./mobile-navigation";

const item = "flex min-h-[3.75rem] flex-1 flex-col items-center justify-center gap-1 text-[0.6875rem] font-semibold transition-colors";

/** The phone's only primary navigation. "Explore" opens everything else. */
export function MobileDock() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const link = (href: string, label: string, Icon: typeof House, on: boolean) => (
    <Link href={href} aria-current={on ? "page" : undefined} className={cn(item, on ? "text-emerald" : "text-muted")}>
      <Icon aria-hidden className="size-[1.35rem]" strokeWidth={on ? 2.4 : 1.8} />{label}
    </Link>
  );
  return (
    <>
      <nav aria-label="Main" className="no-print fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden">
        {link("/", "Home", House, path === "/")}
        {link("/prayer-times", "Prayer", MoonStar, path.startsWith("/prayer"))}
        <button type="button" onClick={() => setMenu(true)} aria-haspopup="dialog" className={cn(item, "text-emerald")}>
          <span className="grid h-8 w-12 place-items-center rounded-full bg-emerald text-gold-light"><LayoutGrid aria-hidden className="size-5" /></span>
          Explore
        </button>
        {link("/resources/bookmarks", "Saved", Bookmark, path === "/resources/bookmarks")}
        {link("/my-mssn", "My MSSN", UserRound, path === "/my-mssn")}
      </nav>
      <MobileNavigation open={menu} onOpenChange={setMenu} />
    </>
  );
}
