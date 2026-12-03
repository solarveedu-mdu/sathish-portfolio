import Image, { type ImageProps } from "next/image";

/**
 * next/image wrapper. SVG placeholders are served as-is (no optimisation);
 * photographs (JPG/PNG/WebP/AVIF) go through the Next.js image optimiser.
 */
export function SmartImage({ alt, unoptimized, ...props }: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  return <Image alt={alt} {...props} unoptimized={unoptimized ?? src.endsWith(".svg")} />;
}
