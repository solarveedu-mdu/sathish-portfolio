"use client";

import { useSyncExternalStore } from "react";

/** Minutes since midnight in Madurai (India Standard Time). */
const madurai = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return get("hour") * 60 + get("minute");
};

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};

/** Approximate daylight window in Madurai (it varies little across the year). */
const SUNRISE = 6 * 60;
const SUNSET = 18 * 60 + 15;

/**
 * A small live dial: where the sun is over Madurai right now, drawn on an arc
 * from sunrise to sunset. Rendered on the client only (it depends on the clock).
 */
export function SolarClock() {
  const minutes = useSyncExternalStore(subscribe, madurai, () => -1);
  if (minutes < 0) return <div className="h-14 w-56" aria-hidden />;

  const day = minutes >= SUNRISE && minutes <= SUNSET;
  const t = Math.min(1, Math.max(0, (minutes - SUNRISE) / (SUNSET - SUNRISE)));
  // Point on the arc  M 4 40  Q 60 -16  116 40  (quadratic Bézier).
  const x = (1 - t) ** 2 * 4 + 2 * (1 - t) * t * 60 + t ** 2 * 116;
  const y = (1 - t) ** 2 * 40 + 2 * (1 - t) * t * -16 + t ** 2 * 40;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const time = `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;

  return (
    <div className="flex items-end gap-4">
      <svg viewBox="0 0 120 44" className="h-12 w-28 overflow-visible" aria-hidden>
        <path d="M 4 40 Q 60 -16 116 40" fill="none" stroke="rgba(255,255,255,0.18)" strokeDasharray="2 4" />
        <line x1="0" x2="120" y1="40" y2="40" stroke="rgba(143,176,255,0.4)" />
        {day ? (
          <>
            <circle cx={x} cy={y} r="9" fill="#D99A4E" opacity="0.35" />
            <circle cx={x} cy={y} r="4.5" fill="#E8B65F" />
          </>
        ) : (
          <circle cx="60" cy="14" r="4" fill="#8FB0FF" />
        )}
      </svg>
      <p className="eyebrow text-right text-haze">
        Madurai · <span className="text-cream">{time}</span>
        <br />
        <span className="text-white/45">{day ? "Sun is up — panels at work" : "After sunset"}</span>
      </p>
    </div>
  );
}
