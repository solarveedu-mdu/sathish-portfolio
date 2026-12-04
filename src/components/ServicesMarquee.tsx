import { company } from "@/data/portfolio";

/** Service names from the content file, plus two listed in `company.moreServices`. */
const ITEMS = [...company.services.map((s) => s.title), "Hybrid Systems", "Energy Storage"];

/**
 * A slow, endless band of service names between Vision and The Company.
 * Alternates solid and outlined type, separated by gold suns; edges fade out.
 * Pauses on hover. Reduced-motion users get a still band (global CSS rule).
 * Purely decorative for screen readers — the services are listed in full in
 * The Company section — so the moving copy is hidden from them.
 */
export function ServicesMarquee() {
  const row = (copy: number) =>
    ITEMS.map((item, i) => (
      <span key={`${copy}-${i}`} className="flex shrink-0 items-center gap-10 pr-10">
        <span
          className={
            i % 2 === 0
              ? "font-display text-4xl font-semibold tracking-tight text-cream sm:text-6xl"
              : "font-display text-outline text-4xl font-semibold tracking-tight text-sun/70 sm:text-6xl"
          }
        >
          {item}
        </span>
        <span className="text-2xl text-sun sm:text-3xl">✺</span>
      </span>
    ));

  return (
    <section aria-hidden className="relative overflow-hidden border-y border-white/10 bg-night py-10 sm:py-14">
      <div className="mask-fade-x">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {row(0)}
          {row(1)}
        </div>
      </div>
    </section>
  );
}
