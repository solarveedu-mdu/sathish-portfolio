import Image from "next/image";
import { brand } from "@/data/portfolio";
import { cn } from "@/lib/content";

/**
 * The official Solar Veedu logo on a white plate, so the blue artwork stays
 * legible on the site's dark backgrounds.
 */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn("inline-flex items-center rounded-xl bg-[#fff] px-2.5 py-1.5 shadow-[0_6px_24px_-14px_rgba(11,59,46,0.45)] ring-1 ring-black/5", className)}>
      <Image
        src={brand.logo.src}
        alt={brand.logo.alt}
        width={brand.logo.width}
        height={brand.logo.height}
        preload={priority}
        className="h-full w-auto"
        sizes="120px"
      />
    </span>
  );
}

/** Round badge version of the logo. */
export function LogoBadge({ className }: { className?: string }) {
  return (
    <Image
      src={brand.badge.src}
      alt={brand.badge.alt}
      width={brand.badge.width}
      height={brand.badge.height}
      className={cn("rounded-full", className)}
      sizes="96px"
    />
  );
}
