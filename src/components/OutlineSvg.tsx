"use client";

import { svgElements } from "@/engine/svg";
import type { WordResult } from "@/engine/types";
import { memo } from "react";

export interface AnimationSpec {
  /** Changing the key restarts the animation. */
  key: number;
  /** Seconds before the first stroke starts. */
  delay: number;
  /** Line units per second. */
  speed: number;
}

/** Seconds needed to animate an outline at a given speed. */
export function outlineDuration(word: WordResult, speed: number): number {
  return word.elements.reduce((s, e) => s + elementDuration(e.length, speed), 0);
}
function elementDuration(length: number, speed: number) {
  return Math.max(0.06, length / speed);
}

export interface OutlineSvgProps {
  word: WordResult;
  /** Pixels per line unit (= the ruled line spacing). */
  scale: number;
  /**
   * "line": fixed height of one ruled line with the baseline at 72% (overflow visible), for notebook flow.
   * "fit": tight box around the outline.
   */
  mode?: "line" | "fit";
  highlightUnit?: number | null;
  onHoverUnit?: (unit: number | null) => void;
  onSelect?: () => void;
  animation?: AnimationSpec | null;
  strokeWidth?: number;
  /** Highlight strokes from later lessons. */
  showFlags?: boolean;
  className?: string;
}

const PAD = 0.12;
const LINE_ABOVE = 0.72;

function OutlineSvgImpl({
  word,
  scale,
  mode = "fit",
  highlightUnit = null,
  onHoverUnit,
  onSelect,
  animation,
  strokeWidth = 0.03,
  showFlags = false,
  className,
}: OutlineSvgProps) {
  const els = svgElements(word);
  const { minX, minY, maxX, maxY } = word.bbox;
  const width = maxX - minX + 2 * PAD;
  let vb: number[];
  if (mode === "line") vb = [minX - PAD, -LINE_ABOVE, width, 1];
  else vb = [minX - PAD, -(maxY + PAD), width, maxY - minY + 2 * PAD];

  const flaggedForms = new Set(word.flags.filter((f) => f.kind === "stroke").map((f) => f.id));
  const flaggedRules = new Set(word.flags.filter((f) => f.kind === "rule").map((f) => f.id));

  const starts: number[] = [];
  {
    let acc = animation?.delay ?? 0;
    for (const s of els) {
      starts.push(acc);
      acc += elementDuration(s.el.length, animation?.speed ?? 1);
    }
  }
  const label = `Gregg outline for "${word.text}": ${word.metaform}`;

  return (
    <svg
      viewBox={vb.join(" ")}
      width={vb[2] * scale}
      height={vb[3] * scale}
      role="img"
      aria-label={label}
      className={className}
      style={{ overflow: "visible" }}
      onClick={onSelect}
      onMouseLeave={() => onHoverUnit?.(null)}
    >
      <title>{label}</title>
      {els.map((s, idx) => {
        const el = s.el;
        const dur = elementDuration(el.length, animation?.speed ?? 1);
        const start = starts[idx];
        const hl = highlightUnit !== null && el.unit === highlightUnit;
        const flagged = showFlags && (flaggedForms.has(el.form) || flaggedRules.has(el.rule) || (word.units[el.unit] && flaggedRules.has(word.units[el.unit].rule)));
        const color = hl ? "var(--highlight)" : flagged ? "var(--warn)" : "currentColor";
        const anim = animation
          ? { animation: `${s.dot ? "gregg-appear" : "gregg-draw"} ${dur}s linear ${start}s both` }
          : undefined;
        const hover = onHoverUnit
          ? {
              onMouseEnter: () => onHoverUnit(el.unit >= 0 ? el.unit : null),
              onPointerDown: () => onHoverUnit(el.unit >= 0 ? el.unit : null),
            }
          : {};
        if (s.dot) {
          return (
            <g key={`${animation?.key ?? 0}-${idx}`} {...hover}>
              <circle cx={s.dot.cx} cy={s.dot.cy} r={(s.dot.r * strokeWidth) / 0.03} fill={color} style={anim} data-form={el.form} />
              {onHoverUnit && <circle cx={s.dot.cx} cy={s.dot.cy} r={0.08} fill="transparent" />}
            </g>
          );
        }
        return (
          <g key={`${animation?.key ?? 0}-${idx}`} {...hover}>
            <path
              d={s.d}
              fill="none"
              stroke={color}
              strokeWidth={hl ? strokeWidth * 1.6 : strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={animation ? 1 : undefined}
              style={anim}
              data-form={el.form}
              data-rule={el.rule}
            />
            {onHoverUnit && <path d={s.d} fill="none" stroke="transparent" strokeWidth={0.12} />}
          </g>
        );
      })}
    </svg>
  );
}

export const OutlineSvg = memo(OutlineSvgImpl);
