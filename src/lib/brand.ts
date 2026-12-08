import { school } from "@/config/school";

const toRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};
const mix = (a: readonly number[], b: readonly number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const str = (c: readonly number[]) => c.join(" ");

/** Converts the configured brand hex colours into CSS custom properties consumed by Tailwind. */
export function brandCssVars() {
  const b = school.brand;
  const primary = toRgb(b.primary);
  const deep = toRgb(b.primaryDeep);
  const accent = toRgb(b.secondary);
  const ivory = toRgb(b.ivory);
  const ink = toRgb(b.ink);
  return `:root{--brand:${str(primary)};--brand-deep:${str(deep)};--brand-soft:${str(mix(primary, [255, 255, 255], 0.16))};--accent:${str(accent)};--accent-soft:${str(mix(accent, ivory, 0.62))};--ivory:${str(ivory)};--ivory-dim:${str(mix(ivory, accent, 0.09))};--ink:${str(ink)};--ink-soft:${str(mix(ink, ivory, 0.25))};--ink-mute:${str(mix(ink, ivory, 0.45))};--line:${str(mix(ivory, accent, 0.22))};}`;
}
