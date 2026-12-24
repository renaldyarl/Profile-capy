import { MenuPhoto } from "@/components/menu-photo";
import { cn } from "@/lib/cn";
import type { MenuItem } from "@/lib/menu";

/**
 * Small tilted round stamp that marks a Top Picks item. Two short lines, since
 * "top picks" on one line is wider than the stamp.
 */
function FeaturedStamp({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-grid size-[52px] flex-none -rotate-12 place-items-center self-center rounded-full border-[1.5px] border-terracotta-deep text-center text-[10px] leading-[1.1] font-extrabold text-terracotta-deep",
        className,
      )}
    >
      <span>
        top
        <br />
        picks
      </span>
    </span>
  );
}

/**
 * One line of a menu board: name, dotted leader, price, then details. With
 * `showPhoto`, the item's photo (or an empty block) sits to the left of it all.
 */
export function MenuRow({
  item,
  showStamp = false,
  showPhoto = false,
  className,
}: {
  item: MenuItem;
  showStamp?: boolean;
  showPhoto?: boolean;
  className?: string;
}) {
  return (
    <li
      className={cn(
        "-mx-3 flex items-center gap-3 rounded-sm px-3 py-3 transition-colors duration-200 hover:bg-surface-alt motion-reduce:transition-none sm:gap-4",
        className,
      )}
    >
      {showPhoto && <MenuPhoto src={item.imageUrl} />}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          {/* Beside a photo there may be no room for the stamp next to the
              name; it then moves below the name, so the price stays in view. */}
          <span
            className={cn(
              "flex min-w-0 gap-x-2",
              showPhoto ? "flex-wrap items-center" : "items-baseline",
            )}
          >
            <span className="min-w-0 text-lg leading-snug font-extrabold wrap-break-word text-ink">
              {item.name}
            </span>
            {showStamp && item.featured && (
              // Without a photo, the negative margin keeps the row at text height.
              <FeaturedStamp className={showPhoto ? undefined : "-my-3"} />
            )}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "flex-1 border-b-2 border-dotted border-line-strong",
              showPhoto ? "min-w-3 sm:min-w-6" : "min-w-6",
            )}
          />
          <span className="text-lg font-extrabold whitespace-nowrap text-ink tabular-nums">
            {item.price}
          </span>
        </div>
        {item.description && (
          <p className="mt-0.5 text-[15px] leading-normal text-ink-muted">
            {item.description}
          </p>
        )}
        {item.options && (
          <p className="mt-1 text-[13px] font-bold text-terracotta-deep">
            {item.options}
          </p>
        )}
        {item.labels && item.labels.length > 0 && (
          <p className="mt-1 text-[13px] font-bold text-ink-muted">
            {item.labels.join(" · ")}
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
      <div className="h-[72px] rounded-sm bg-surface-alt motion-safe:animate-pulse sm:h-[88px]" />
    </li>
  );
}
