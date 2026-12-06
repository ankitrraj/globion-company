// Ember palette (docs/02-design-system.md). Canvas and WebGL need raw hex values,
// so they live here; CSS reads the same values from app/globals.css.

export const gradient = ["#0B0503", "#C8120A", "#FF5A00", "#FFB23F", "#F7EFE3"] as const;
export const heat = ["#62B23F", "#FF73B9", "#8C3A12", "#FF6A00", "#FFC400"] as const;

export const hexToRgb = (h: string): [number, number, number] => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];

/** Stable small integer from a string, used to seed each product's heatmap. */
export function seedOf(s: string): number {
  let x = 0;
  for (const ch of s) x = (x * 31 + ch.charCodeAt(0)) >>> 0;
  return (x % 9973) + 1;
}

/** Seeded 2D value noise in [0, 1]. */
export function valueNoise(seed: number) {
  const hash = (x: number, y: number) => {
    let s = (x * 374761393 + y * 668265263 + seed * 144665) | 0;
    s = Math.imul(s ^ (s >>> 13), 1274126177);
    return ((s ^ (s >>> 16)) >>> 0) / 4294967295;
  };
  return (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
