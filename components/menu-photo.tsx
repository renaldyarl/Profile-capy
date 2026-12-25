"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Square photo of a menu item, or an empty block of the same size when the
 * item has no photo or the photo fails to load.
 */
export function MenuPhoto({
  src,
  size,
  className,
}: {
  src?: string;
  /** Largest rendered width in px. */
  size: number;
  /** Sets the box, e.g. "size-[72px]" or "aspect-square w-full". */
  className: string;
}) {
  const [failed, setFailed] = useState(false);
  const box = cn("flex-none rounded-sm bg-surface-alt", className);

  if (!src || failed) return <div className={box} />;

  return (
    <Image
      src={src}
      // The item's name is right next to the photo.
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn(box, "object-cover")}
    />
  );
}
