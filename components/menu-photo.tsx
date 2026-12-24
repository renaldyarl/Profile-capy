"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

// MenuRowPlaceholder uses the same two heights.
const box = "size-[72px] flex-none rounded-sm bg-surface-alt sm:size-[88px]";

/**
 * Square photo beside a menu row, or an empty block of the same size when the
 * item has no photo or the photo fails to load.
 */
export function MenuPhoto({ src }: { src?: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <div className={box} />;

  return (
    <Image
      src={src}
      // The item's name is right next to the photo.
      alt=""
      width={88}
      height={88}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn(box, "object-cover")}
    />
  );
}
