import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import logoMark from "@/public/brand/logo-mark.png";

const navLinks = {
  home: [
    { href: "#tentang", label: "Tentang" },
    { href: "/menu", label: "Menu" },
    { href: "#kunjungi", label: "Kunjungi" },
  ],
  menu: [
    { href: "/", label: "Beranda" },
    { href: "#top", label: "Menu", current: true },
    { href: "/#kunjungi", label: "Kunjungi" },
  ],
};

export function SiteHeader({ page }: { page: "home" | "menu" }) {
  const isHome = page === "home";

  return (
    // Positioned, so it stays above the hero photo in Beranda's top right corner.
    <header className="page-container relative z-1 flex flex-wrap items-center gap-x-7 gap-y-1 pt-[18px] pb-3.5">
      <Link
        href={isHome ? "#top" : "/"}
        aria-label={`${site.name}, ${isHome ? "ke atas" : "ke Beranda"}`}
        className="mr-2 rounded-full"
      >
        <Image src={logoMark} alt="" className="size-14 object-contain" preload />
      </Link>
      <nav aria-label="Navigasi utama" className="flex gap-6">
        {navLinks[page].map((link) => (
          <Link
            key={link.label}
            href={link.href}
            aria-current={"current" in link ? "page" : undefined}
            className="link-underline inline-flex min-h-11 items-center text-base font-bold text-ink-muted transition-colors hover:text-ink aria-[current]:text-ink"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
