import type { PlacedElement, Point, WordResult } from "./types";

/**
 * SVG output. Coordinates stay in line units (1 = line spacing); y is flipped
 * so that SVG y grows downward. Callers size the <svg> with width/height.
 */

const f = (n: number) => (Math.round(n * 1000) / 1000).toString();

export function pointsToPath(points: Point[]): string {
  if (!points.length) return "";
  const [p0, ...rest] = points;
  return `M${f(p0.x)} ${f(-p0.y)}` + rest.map((p) => `L${f(p.x)} ${f(-p.y)}`).join("");
}

export interface SvgElement {
  el: PlacedElement;
  /** Path data for strokes; undefined for dots. */
  d?: string;
  dot?: { cx: number; cy: number; r: number };
}

export function svgElements(word: WordResult): SvgElement[] {
  return word.elements.map((el) => {
    if (el.family === "dot") {
      const p = el.points[0];
      return { el, dot: { cx: p.x, cy: -p.y, r: el.radius ?? 0.03 } };
    }
    return { el, d: pointsToPath(el.points) };
  });
}

/** Full standalone SVG markup (for export and server rendering). */
export function wordToSvgString(word: WordResult, opts: { scale?: number; pad?: number; color?: string; strokeWidth?: number } = {}): string {
  const scale = opts.scale ?? 80;
  const pad = opts.pad ?? 0.15;
  const sw = opts.strokeWidth ?? 0.028;
  const color = opts.color ?? "#1d2433";
  const { minX, minY, maxX, maxY } = word.bbox;
  const vb = [minX - pad, -(maxY + pad), maxX - minX + 2 * pad, maxY - minY + 2 * pad];
  const body = svgElements(word)
    .map((s) =>
      s.dot
        ? `<circle cx="${f(s.dot.cx)}" cy="${f(s.dot.cy)}" r="${f(s.dot.r)}" fill="${color}"/>`
        : `<path d="${s.d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`,
    )
    .join("");
  const esc = word.text.replace(/[<>&"]/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(f).join(" ")}" width="${f(vb[2] * scale)}" height="${f(vb[3] * scale)}" role="img" aria-label="Gregg outline for ${esc}"><title>${esc}: ${word.metaform}</title>${body}</svg>`;
}
