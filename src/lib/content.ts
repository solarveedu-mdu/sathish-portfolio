import { settings } from "@/data/portfolio";

/** True when a string still holds an editable placeholder such as "[Year]". */
export const isPlaceholder = (value: string | null | undefined): boolean =>
  !value || /\[[^\]]*\]/.test(value);

/** True when a value is real, supplied content. */
export const isFilled = (value: string | null | undefined): value is string =>
  !!value && value.trim().length > 0 && !isPlaceholder(value);

/**
 * Should this text be shown to visitors?
 * Placeholders are visible while editing, hidden once `hidePlaceholders` is on.
 */
export const shouldShow = (value: string | null | undefined): boolean =>
  !!value && (settings.hidePlaceholders ? isFilled(value) : true);

/** Keep items whose key fields contain real content (or all, while editing). */
export const visibleItems = <T>(items: T[], ...fields: ((item: T) => string)[]): T[] =>
  settings.hidePlaceholders
    ? items.filter((item) => fields.every((get) => isFilled(get(item))))
    : items;

export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");

/** Format a phone number for a tel: link. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
