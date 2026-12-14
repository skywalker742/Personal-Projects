import type { MarkDef } from "@/engine/strokes";
import { pointsToPath } from "@/engine/svg";

const LINE_ABOVE = 0.72;

export function MarkSvg({ mark, scale, strokeWidth = 0.03 }: { mark: MarkDef; scale: number; strokeWidth?: number }) {
  const w = Math.max(mark.advance, 0.2);
  return (
    <svg viewBox={`0 ${-LINE_ABOVE} ${w} 1`} width={w * scale} height={scale} role="img" aria-label={mark.name} style={{ overflow: "visible" }}>
      <title>{mark.name}</title>
      {mark.paths.map((p, k) => (
        <path key={k} d={pointsToPath(p)} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** Numbers are written as figures, sitting on the line. */
export function NumberSvg({ text, scale }: { text: string; scale: number }) {
  const w = 0.2 * text.length + 0.05;
  return (
    <svg viewBox={`0 ${-LINE_ABOVE} ${w} 1`} width={w * scale} height={scale} role="img" aria-label={text} style={{ overflow: "visible" }}>
      <text x={0} y={-0.02} fontSize={0.34} fill="currentColor" fontFamily="ui-sans-serif, system-ui">
        {text}
      </text>
    </svg>
  );
}
