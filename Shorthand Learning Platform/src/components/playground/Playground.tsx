"use client";

import { useMemo, useState } from "react";
import { Breakdown } from "@/components/Breakdown";
import { MarkSvg, NumberSvg } from "@/components/MarkSvg";
import { OutlineSvg, outlineDuration } from "@/components/OutlineSvg";
import { useEngine } from "@/lib/useEngine";
import type { TextItem } from "@/engine";

const SAMPLE = "I will see the stone in the snow. He can read the note at home.";
const WORD_GAP = 0.35; // seconds between words when playing
const PAD_TOP = 16; // px

interface Hl {
  item: number;
  unit: number;
}

export function Playground() {
  const { engine, ready, error } = useEngine();
  const [text, setText] = useState(SAMPLE);
  const [lesson, setLesson] = useState<number | "all">("all");
  const [scale, setScale] = useState(72);
  const [speed, setSpeed] = useState(1.5);
  const [anim, setAnim] = useState<number | null>(null);
  const [hl, setHl] = useState<Hl | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  const maxLesson = lesson === "all" ? undefined : lesson;
  const items: TextItem[] = useMemo(
    () => (ready ? engine.writeText(text, { maxLesson }) : []),
    // `ready` changes when the dictionary arrives, which changes the results
    [engine, text, maxLesson, ready],
  );

  // Per-item animation delays (sequential, in writing order).
  const delays = useMemo(() => {
    const out: number[] = [];
    let t = 0;
    for (const it of items) {
      out.push(t);
      if (it.kind === "word") t += outlineDuration(it.word, speed) + WORD_GAP;
    }
    return out;
  }, [items, speed]);

  const wordItems = items.map((it, k) => ({ it, k })).filter((x) => x.it.kind === "word");
  const flagged = wordItems.filter((x) => x.it.kind === "word" && x.it.word.flags.length > 0).length;

  const hoverFor = (item: number) => (unit: number | null) => setHl(unit === null ? null : { item, unit });

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <h1 className="text-2xl font-semibold">Playground</h1>
      <p className="mt-1 text-sm text-ink-soft">Type English and see it written in Gregg Shorthand Simplified.</p>

      <label htmlFor="pg-text" className="sr-only">
        Text to write in shorthand
      </label>
      <textarea
        id="pg-text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setAnim(null);
        }}
        rows={3}
        className="mt-4 w-full rounded-lg border border-border bg-paper-2 p-3 text-base"
        placeholder="Type something…"
      />

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <button
          type="button"
          onClick={() => setAnim((a) => (a ?? 0) + 1)}
          className="rounded-md bg-accent px-4 py-1.5 font-medium text-paper disabled:opacity-50"
          disabled={!ready}
        >
          ▶ Play
        </button>
        <label className="flex items-center gap-2">
          Rules
          <select
            value={lesson}
            onChange={(e) => setLesson(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="rounded border border-border bg-paper-2 px-2 py-1"
          >
            <option value="all">All rules</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                Limit to Lesson {n}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2">
          Size
          <input type="range" min={40} max={120} step={4} value={scale} onChange={(e) => setScale(Number(e.target.value))} aria-label="Outline size" />
        </label>
        <label className="flex items-center gap-2">
          Speed
          <input type="range" min={0.4} max={4} step={0.1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Animation speed" />
        </label>
        {lesson !== "all" && flagged > 0 && (
          <span className="text-warn">
            {flagged} word{flagged > 1 ? "s use" : " uses"} material not learned yet
          </span>
        )}
      </div>

      <div
        className="ruled mt-4 min-h-[160px] rounded-lg border border-border pb-4 pl-14 pr-4 text-ink"
        style={
          {
            "--line-gap": `${scale}px`,
            paddingTop: PAD_TOP,
            backgroundPositionY: `0, ${PAD_TOP + 0.72 * scale - scale + 1}px`,
          } as React.CSSProperties
        }
        data-testid="notebook"
      >
        {!ready && !error && <p className="text-ink-soft" style={{ lineHeight: `${scale}px` }}>Loading pronouncing dictionary…</p>}
        {error && <p className="text-warn">Could not load the dictionary: {error}</p>}
        <div className="flex flex-wrap items-start" style={{ columnGap: scale * 0.3 }}>
          {items.map((it, k) => {
            if (it.kind === "break") return <div key={k} className="basis-full" />;
            if (it.kind === "number") return <NumberSvg key={k} text={it.text} scale={scale} />;
            if (it.kind === "mark") return <MarkSvg key={k} mark={it.mark} scale={scale} />;
            const w = it.word;
            return (
              <OutlineSvg
                key={k}
                word={w}
                scale={scale}
                mode="line"
                highlightUnit={hl?.item === k ? hl.unit : null}
                onHoverUnit={hoverFor(k)}
                onSelect={() => setSelected(k)}
                animation={anim ? { key: anim, delay: delays[k], speed } : null}
                showFlags={lesson !== "all"}
                className={`cursor-pointer ${selected === k ? "rounded bg-accent-soft/60" : ""}`}
              />
            );
          })}
        </div>
      </div>

      <section className="mt-6" aria-labelledby="bd-title">
        <h2 id="bd-title" className="text-lg font-semibold">
          Breakdown
        </h2>
        <p className="text-xs text-ink-soft">Hover or tap a stroke or a letter to see where it came from. Click an outline to jump to its card.</p>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          {wordItems.map(({ it, k }) =>
            it.kind === "word" ? (
              <div key={k} ref={selected === k ? (el) => el?.scrollIntoView({ block: "nearest", behavior: "smooth" }) : undefined}>
                <Breakdown word={it.word} highlightUnit={hl?.item === k ? hl.unit : null} onHoverUnit={hoverFor(k)} />
              </div>
            ) : null,
          )}
        </div>
      </section>
    </div>
  );
}
