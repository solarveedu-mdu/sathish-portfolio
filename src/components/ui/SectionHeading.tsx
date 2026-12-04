import { Reveal } from "./Reveal";
import { WordReveal } from "./WordReveal";
import { SunriseRule } from "./SunriseRule";
import { cn } from "@/lib/content";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  intro?: string;
  id?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
};

/** Section heading: glowing numbered pill, word-by-word title, optional intro. */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  id,
  tone = "dark",
  align = "left",
  className,
}: SectionHeadingProps) {
  const muted = tone === "dark" ? "text-mist" : "text-night/60";
  const center = align === "center";
  return (
    <header className={cn("flex flex-col", center && "items-center text-center", className)}>
      <Reveal>
        <p
          className={cn(
            "eyebrow inline-flex items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5",
            tone === "dark" ? "border-white/10 bg-white/[0.03]" : "border-night/10 bg-night/[0.03]",
            muted,
          )}
        >
          <span className="bg-sunrise flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[10px] font-medium tracking-normal text-night">
            {index}
          </span>
          {label}
        </p>
      </Reveal>
      <h2 id={id} className={cn("text-display-lg mt-8 max-w-5xl text-balance", center && "mx-auto")}>
        <WordReveal text={title} />
      </h2>
      <SunriseRule align={align} />
      {intro ? (
        <Reveal delay={0.2}>
          <p className={cn("mt-7 max-w-2xl text-lg leading-relaxed", muted, center && "mx-auto")}>{intro}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
