"use client";

import { RULES, STROKES } from "@/engine";
import type { WordResult } from "@/engine/types";

const SOURCE_LABEL: Record<WordResult["source"], string> = {
  briefForm: "brief form",
  phrase: "phrase",
  override: "hand-tuned",
  rules: "by rule",
  fallback: "guessed sounds",
  punctuation: "punctuation",
  literal: "literal",
};

export interface BreakdownProps {
  word: WordResult;
  highlightUnit: number | null;
  onHoverUnit: (u: number | null) => void;
}

/** Spelling → sounds → strokes → rule notes for one word (SPEC §6.1). */
export function Breakdown({ word, highlightUnit, onHoverUnit }: BreakdownProps) {
  const text = word.text;
  // which unit owns each letter (first match)
  const owner: (number | null)[] = Array.from(text, () => null);
  word.units.forEach((u, k) => {
    if (!u.letters) return;
    for (let i = u.letters[0]; i < u.letters[1]; i++) if (owner[i] === null) owner[i] = k;
  });
  const hlLetters = new Set<number>();
  if (highlightUnit !== null) {
    const u = word.units[highlightUnit];
    if (u?.letters) for (let i = u.letters[0]; i < u.letters[1]; i++) hlLetters.add(i);
  }
  const seenRules = new Set<string>();
  const notes = word.notes.filter((n) => {
    const key = `${n.rule}|${n.text}`;
    if (seenRules.has(key)) return false;
    seenRules.add(key);
    return true;
  });

  return (
    <div className="rounded-lg border border-border bg-paper-2 p-3 text-sm" onMouseLeave={() => onHoverUnit(null)}>
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-lg font-semibold" aria-label={`Spelling: ${text}`}>
          {Array.from(text).map((ch, i) => (
            <span
              key={i}
              onMouseEnter={() => onHoverUnit(owner[i])}
              className={hlLetters.has(i) ? "rounded bg-highlight-soft text-highlight" : owner[i] === null && ch !== " " ? "text-ink-soft" : ""}
            >
              {ch}
            </span>
          ))}
        </span>
        <span className="rounded-full border border-border px-2 text-xs text-ink-soft">{SOURCE_LABEL[word.source]}</span>
        <code className="ml-auto rounded bg-paper px-1.5 font-mono text-xs" title="Metaform">
          {word.metaform}
        </code>
      </div>

      {word.phonemes.length > 0 && (
        <div className="mt-2">
          <span className="text-ink-soft">Sounds: </span>
          <span className="font-mono text-xs">{word.phonemes.join(" ")}</span>
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-1">
        <span className="text-ink-soft">Strokes: </span>
        {word.units.map((u, k) => {
          const f = STROKES[u.form ?? u.sym];
          const flagged = word.flags.some((fl) => fl.id === f?.id || fl.id === u.rule);
          return (
            <button
              key={k}
              type="button"
              onMouseEnter={() => onHoverUnit(k)}
              onFocus={() => onHoverUnit(k)}
              onClick={() => onHoverUnit(k)}
              title={`${f?.name ?? u.sym} — ${RULES[u.rule]?.title ?? u.rule}${f ? ` (Lesson ${f.lesson > 5 ? "6+" : f.lesson})` : ""}`}
              className={`rounded border px-1.5 font-mono text-xs ${
                highlightUnit === k ? "border-highlight bg-highlight-soft text-highlight" : flagged ? "border-warn text-warn" : "border-border bg-paper"
              }`}
            >
              {u.form ?? u.sym}
            </button>
          );
        })}
      </div>

      {notes.length > 0 && (
        <ul className="mt-2 space-y-0.5 text-xs text-ink-soft">
          {notes.map((n, k) => (
            <li key={k}>
              <span className="font-medium text-ink">{RULES[n.rule]?.title ?? n.rule}:</span> {n.text}
            </li>
          ))}
        </ul>
      )}
      {word.flags.length > 0 && (
        <ul className="mt-2 space-y-0.5 text-xs text-warn">
          {word.flags.map((f, k) => (
            <li key={k}>Not learned yet: {f.message}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
