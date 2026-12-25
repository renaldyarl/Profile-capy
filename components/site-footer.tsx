import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import logoMarkCream from "@/public/brand/logo-mark-cream.png";

const linkClass =
  "link-underline inline-flex min-h-11 items-center font-bold text-on-ink hover:text-peach";

/**
 * Ink footer: one small row. On Beranda it continues the ink Kunjungi section,
 * so a hairline separates the two instead of extra padding.
 */
export function SiteFooter({ page }: { page: "home" | "menu" }) {
  const isHome = page === "home";

  return (
    <footer className="bg-ink pb-[clamp(40px,5vw,64px)] text-on-ink">
      <div className="page-container">
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-base leading-[1.6]",
            isHome ? "border-t border-ink-muted pt-7" : "pt-12",
          )}
        >
          <Image
            src={logoMarkCream}
            alt={site.name}
            className="size-14 object-contain"
          />
          <div className="flex flex-wrap items-center gap-x-7">
            <Link href={isHome ? "/menu" : "/"} className={linkClass}>
              {isHome ? "Menu" : "Beranda"}
            </Link>
            <a href={site.instagramUrl} className={linkClass}>
              Instagram
            </a>
            <p className="flex min-h-11 items-center">© 2026 {site.name}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
