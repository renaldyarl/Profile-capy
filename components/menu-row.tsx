import { MenuPhoto } from "@/components/menu-photo";
import { cn } from "@/lib/cn";
import type { MenuItem } from "@/lib/menu";

/**
 * One line of a menu board: name, dotted leader, price, then details. With
 * `showPhoto`, the item's photo (or an empty block) sits to the left of it all.
 */
export function MenuRow({
  item,
  showPhoto = false,
  className,
}: {
  item: MenuItem;
  showPhoto?: boolean;
  className?: string;
}) {
  const notes = [...(item.featured ? ["Top picks"] : []), ...(item.labels ?? [])];

  return (
    <li
      className={cn(
        "-mx-3 flex items-center gap-4 rounded-sm p-3 transition-colors duration-200 hover:bg-surface-alt motion-reduce:transition-none",
        className,
      )}
    >
      {showPhoto && (
        // MenuRowPlaceholder uses the same height.
        <MenuPhoto src={item.imageUrl} size={72} className="size-[72px]" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 text-lg leading-[1.4] font-extrabold text-ink">
          <span className="min-w-0 wrap-anywhere">{item.name}</span>
          <span
            aria-hidden="true"
            className="min-w-3 flex-1 border-b-2 border-dotted border-line-strong"
          />
          <span className="whitespace-nowrap tabular-nums">{item.price}</span>
        </div>
        {item.description && (
          <p className="mt-0.5 text-[15px] leading-normal text-ink-muted">
            {item.description}
          </p>
        )}
        {item.options && (
          <p className="mt-0.5 text-[15px] leading-normal text-ink-muted">
            {item.options}
          </p>
        )}
        {notes.length > 0 && (
          <p className="mt-1 text-[15px] leading-[1.4] font-bold text-terracotta-deep">
            {notes.join(" · ")}
          </p>
        )}
      </div>
    </li>
  );
}

/** Stands in for a menu row while the menu loads; as tall as a row with a photo. */
export function MenuRowPlaceholder() {
  return (
    <li aria-hidden="true" className="py-3">
      <div className="h-[72px] rounded-sm bg-surface-alt motion-safe:animate-pulse" />
    </li>
  );
}
