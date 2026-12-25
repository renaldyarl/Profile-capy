import Image from "next/image";
import { cn } from "@/lib/cn";

type PhotoSlotProps = {
  src?: string;
  alt: string;
  /** What the photo will show; displayed while `src` is empty. */
  caption: string;
  /** CSS aspect ratio, e.g. "21/9" or "4/5". */
  ratio: string;
  sizes?: string;
  /** "corner" is a quarter circle for a photo set in the page's top right corner. */
  shape?: "block" | "corner";
  /** For a photo that is in view as soon as the page opens. */
  preload?: boolean;
  className?: string;
};

/** A photo, or a solid block that holds the photo's place until it exists. */
export function PhotoSlot({
  src,
  alt,
  caption,
  ratio,
  sizes = "100vw",
  shape = "block",
  preload,
  className,
}: PhotoSlotProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-surface-alt",
        shape === "corner" ? "rounded-bl-[100%]" : "rounded-sm",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      ) : (
        <p className="absolute bottom-3 left-4 pr-4 font-hand text-base leading-snug text-ink-muted sm:bottom-4 sm:left-5 sm:text-lg">
          {caption}
        </p>
      )}
    </div>
  );
}
