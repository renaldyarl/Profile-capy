"use client";

import { MenuPhoto } from "@/components/menu-photo";
import { cn } from "@/lib/cn";
import { useMenu } from "@/lib/use-menu";

const MAX_ITEMS = 3;

// One large photo with two small ones: stacked beside it on laptops, side by
// side under it on phones.
const gridClass =
  "grid grid-cols-2 gap-x-4 gap-y-7 laptop:grid-cols-[minmax(0,2.12fr)_minmax(0,1fr)] laptop:gap-x-6";
const largeCell = "col-span-2 laptop:col-span-1 laptop:row-span-2";

/**
 * Up to three signature items for "Coba ini dulu" on Beranda. On an error, or
 * without any Top Picks item, the list is left out.
 */
export function MenuTeaser({ className }: { className?: string }) {
  const menu = useMenu();
  const listClass = cn(gridClass, className);

  if (menu.status === "loading") {
    return (
      <ul aria-busy="true" className={listClass}>
        <li className="sr-only">Memuat menu…</li>
        {Array.from({ length: MAX_ITEMS }, (_, i) => (
          <li key={i} aria-hidden="true" className={cn(i === 0 && largeCell)}>
            <div className="aspect-square rounded-sm bg-surface-alt motion-safe:animate-pulse" />
            {/* Holds the caption's height: name over price for the small ones on phones. */}
            <div
              className={
                i === 0 ? "mt-3.5 h-[31px]" : "mt-3 h-[49px] laptop:h-[26px]"
              }
            />
          </li>
        ))}
      </ul>
    );
  }

  const featured =
    menu.status === "ready"
      ? menu.categories
          .flatMap((category) => category.items)
          .filter((item) => item.featured)
          .slice(0, MAX_ITEMS)
      : [];
  if (featured.length === 0) return null;

  return (
    <ul className={listClass}>
      {featured.map((item, i) => (
        <li key={i} className={cn(i === 0 && largeCell)}>
          <MenuPhoto
            src={item.imageUrl}
            size={i === 0 ? 723 : 341}
            className="aspect-square w-full"
          />
          <div
            className={cn(
              "flex leading-[1.3] font-extrabold text-ink",
              i === 0
                ? "mt-3.5 items-baseline justify-between gap-4 text-2xl"
                : "mt-3 flex-col gap-0.5 text-lg laptop:flex-row laptop:items-baseline laptop:justify-between laptop:gap-4 laptop:text-xl",
            )}
          >
            <span className="min-w-0 wrap-anywhere">{item.name}</span>
            <span className="tabular-nums">{item.price}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
