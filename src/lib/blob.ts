import type { CSSProperties } from "react";

/*
 * Organic "blob" portrait shape, shared by the Hero and About portraits.
 * Coordinates are 0–1 (they stretch to any box). Traced from the reference:
 * soft flat top, full right shoulder, then a long diagonal cut from the
 * right side down to the bottom centre.
 */
export const BLOB_PATH =
  "M0.18,0.06 C0.3,0 0.7,-0.02 0.93,0.06 C1.02,0.12 1.01,0.42 0.95,0.52 C0.86,0.66 0.6,0.86 0.5,1 C0.4,1.02 0.16,1.02 0.1,0.96 C0,0.86 -0.02,0.5 0.04,0.32 C0.08,0.2 0.12,0.1 0.18,0.06 Z";

/** The same path mirrored left ↔ right (cut moves to the lower-left). */
export const BLOB_PATH_MIRRORED = BLOB_PATH.replace(/(-?\d*\.?\d+),(-?\d*\.?\d+)/g, (_, x: string, y: string) => {
  const mx = Math.round((1 - parseFloat(x)) * 1000) / 1000;
  return `${mx},${y}`;
});

/**
 * A polygon with softly rounded corners, as an SVG path in 0–1 units.
 * `t` is how far along each edge (0–0.5) the rounding starts.
 */
export function roundedPolygonPath(points: [number, number][], t = 0.12): string {
  const n = points.length;
  const r = (v: number) => Math.round(v * 10000) / 10000;
  const segs = points.map((v, i) => {
    const p = points[(i - 1 + n) % n];
    const q = points[(i + 1) % n];
    const a = [v[0] + (p[0] - v[0]) * t, v[1] + (p[1] - v[1]) * t];
    const b = [v[0] + (q[0] - v[0]) * t, v[1] + (q[1] - v[1]) * t];
    return { a, v, b };
  });
  let d = `M${r(segs[0].a[0])},${r(segs[0].a[1])}`;
  segs.forEach(({ a, v, b }, i) => {
    if (i > 0) d += ` L${r(a[0])},${r(a[1])}`;
    d += ` Q${r(v[0])},${r(v[1])} ${r(b[0])},${r(b[1])}`;
  });
  return `${d} Z`;
}

/** Pointy-top hexagon (a solar cell) with rounded corners. Use in a box with
    aspect ratio ≈ 0.866 (width / height) for a regular hexagon. */
export const HEX_PATH = roundedPolygonPath(
  [
    [0.5, 0],
    [1, 0.25],
    [1, 0.75],
    [0.5, 1],
    [0, 0.75],
    [0, 0.25],
  ],
  0.14,
);

/**
 * CSS mask style for a path. A mask stretches with the element in every
 * browser (an SVG `clip-path: url()` can mis-size under 3D tilt or filters),
 * so the image and an SVG outline drawn with the same path always match.
 */
export function blobMask(path: string): CSSProperties {
  const url = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" preserveAspectRatio="none"><path d="${path}" fill="#000"/></svg>`,
  )}")`;
  return {
    WebkitMaskImage: url,
    maskImage: url,
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };
}
