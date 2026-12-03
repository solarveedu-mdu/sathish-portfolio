"use client";

import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/content";

type CtaLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "outline" | "outline-dark";
  icon?: "arrow" | "down" | "none";
  className?: string;
  external?: boolean;
};

const styles = {
  gold: "bg-sunrise shine text-night shadow-[0_10px_40px_-10px_rgba(217,154,78,0.7)] hover:shadow-[0_14px_50px_-8px_rgba(217,154,78,0.95)]",
  outline: "glass text-cream hover:border-sun/60 hover:text-sun",
  "outline-dark": "border border-night/20 text-night hover:bg-night hover:text-[#f7f2e8]",
};

/** Primary call-to-action. In-page anchors scroll smoothly; external links open in a new tab. */
export function CtaLink({
  href,
  children,
  variant = "gold",
  icon = "arrow",
  className,
  external,
}: CtaLinkProps) {
  const scrollTo = useScrollTo();
  const isAnchor = href.startsWith("#");
  const Icon = icon === "down" ? ArrowDown : ArrowUpRight;

  return (
    <Magnetic>
      <a
        href={href}
        onClick={
          isAnchor
            ? (e) => {
                e.preventDefault();
                scrollTo(href);
              }
            : undefined
        }
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cn(
          "group relative inline-flex h-14 items-center gap-3 rounded-full pr-2 pl-7 text-sm font-semibold tracking-wide transition-all duration-500",
          styles[variant],
          className,
        )}
      >
        <span className="relative z-10">{children}</span>
        {icon !== "none" ? (
          <span
            className={cn(
              "relative z-10 flex size-10 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 ease-[var(--ease-expo)]",
              variant === "gold" ? "bg-night text-sun" : "bg-white/10",
              icon !== "down" && "group-hover:rotate-45",
            )}
          >
            <Icon
              aria-hidden
              className={cn(
                "size-4 transition-transform duration-500 ease-[var(--ease-expo)]",
                icon === "down" ? "group-hover:translate-y-[2px]" : "",
              )}
            />
          </span>
        ) : (
          <span className="w-5" />
        )}
        {external ? <span className="sr-only">(opens in a new tab)</span> : null}
      </a>
    </Magnetic>
  );
}
