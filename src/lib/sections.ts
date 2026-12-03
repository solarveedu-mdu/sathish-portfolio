import { journey, media, navigation } from "@/data/portfolio";
import { isFilled, visibleItems } from "./content";

/**
 * Sections that may be hidden when they have no verified content.
 * Navigation links to them are dropped too, so the menu never points at a
 * missing section.
 */
const hidden = new Set<string>();

if (!visibleItems(journey, (m) => m.year, (m) => m.position, (m) => m.organization).length) {
  hidden.add("#journey");
}

export const visibleNavigation = navigation.filter((n) => !hidden.has(n.href));

/** True when the Media section has verified items to show. */
export const hasMedia = media.some((m) => m.verified && isFilled(m.title));
