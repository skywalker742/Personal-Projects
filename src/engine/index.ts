import { alignPhonemes } from "./align";
import { BRIEF_FORMS, findBriefForm, findPhrase, type BriefForm } from "./briefForms";
import { resolveForms } from "./forms";
import { layoutUnits } from "./layout";
import { formatMetaform, parseMetaform } from "./metaform";
import { findOverride } from "./overrides";
import { pronounce } from "./phonemes";
import { RULES, ruleLesson } from "./rules";
import { phonemesToSounds } from "./sounds";
import { getForm, isDownstroke, MARKS, type MarkDef } from "./strokes";
import { tokenize } from "./tokenize";
import type { EngineOptions, Flag, PlacedElement, PronounceFn, RuleNote, SoundUnit, WordResult } from "./types";

export * from "./types";
export { parseMetaform, formatMetaform, isValidMetaform } from "./metaform";
export { STROKES, MARKS, getForm, isDownstroke } from "./strokes";
export { RULES } from "./rules";
export { BRIEF_FORMS, PHRASES } from "./briefForms";
export { OVERRIDES } from "./overrides";

export type TextItem =
  | { kind: "word"; word: WordResult; start: number }
  | { kind: "mark"; mark: MarkDef; text: string; start: number }
  | { kind: "number"; text: string; start: number }
  | { kind: "break"; start: number };

/** Rough letter spans for outlines that don't come from the aligner (overrides). */
const SYM_LETTERS: Record<string, string> = {
  a: "a", e: "eiy", i: "iy", o: "oau", s: "szc", x: "x", f: "f", v: "v", p: "p", b: "b", k: "kcq", g: "g",
  r: "r", l: "l", n: "n", m: "m", t: "t", d: "d", sh: "s", ch: "c", j: "jg", th: "t", h: "h", ing: "i", u: "uo",
};
function guessLetters(word: string, syms: string[]): ([number, number] | null)[] {
  const w = word.toLowerCase();
  let pos = 0;
  return syms.map((s) => {
    const set = SYM_LETTERS[s] ?? s[0];
    for (let k = pos; k < w.length; k++) {
      if (set.includes(w[k])) {
        const len = s === "sh" || s === "ch" || s === "th" ? 2 : s === "ing" ? 3 : 1;
        pos = k + 1;
        return [k, Math.min(w.length, k + len)];
      }
    }
    return null;
  });
}

function unitsFromMetaform(metaform: string, rule: string, word: string, wholeSpan: boolean): SoundUnit[] {
  const toks = parseMetaform(metaform);
  const letters = wholeSpan ? toks.map(() => [0, word.length] as [number, number]) : guessLetters(word, toks.map((t) => t.sym));
  return toks.map((t, k) => ({ sym: t.sym, form: t.form, phonemes: [], letters: letters[k], rule }));
}

export class GreggEngine {
  constructor(private lookup?: PronounceFn) {}

  setPronouncer(lookup: PronounceFn) {
    this.lookup = lookup;
  }

  /** Sound units for a single word (before forms/layout). */
  private unitsFor(word: string, opts: EngineOptions): { units: SoundUnit[]; phonemes: string[]; source: WordResult["source"]; notes: RuleNote[]; lookupId?: string } {
    const max = opts.maxLesson ?? Infinity;
    const lower = word.toLowerCase();
    const bf = findBriefForm(lower, max);
    if (bf) {
      return {
        units: unitsFromMetaform(bf.metaform, "brief-form", word, true),
        phonemes: [],
        source: "briefForm",
        notes: [{ rule: "brief-form", text: `Brief form for "${bf.words.join(", ")}".` }],
        lookupId: bf.id,
      };
    }
    const pr = pronounce(lower, this.lookup);
    const ov = findOverride(lower);
    if (ov) {
      return {
        units: unitsFromMetaform(ov.metaform, "override", word, false),
        phonemes: pr.phonemes,
        source: "override",
        notes: [{ rule: "override", text: ov.reason }],
        lookupId: lower,
      };
    }
    const spans = alignPhonemes(lower, pr.phonemes);
    const { units, notes } = phonemesToSounds(lower, pr.phonemes, spans);
    if (pr.source === "fallback") notes.unshift({ rule: "guessed-pronunciation", text: "Not in the pronouncing dictionary: sounds guessed from the spelling." });
    return { units, phonemes: pr.phonemes, source: pr.source === "fallback" ? "fallback" : "rules", notes };
  }

  private finish(
    text: string,
    base: { units: SoundUnit[]; phonemes: string[]; source: WordResult["source"]; notes: RuleNote[]; lookupId?: string },
    opts: EngineOptions,
    capitalized = false,
  ): WordResult {
    const max = opts.maxLesson ?? Infinity;
    const units = base.units;
    const notes = [...base.notes, ...resolveForms(units, max)];
    const lay = layoutUnits(units);
    notes.push(...lay.notes);
    const elements: PlacedElement[] = lay.elements;
    if (capitalized) {
      const cap = MARKS.capital;
      const cx = (lay.bbox.minX + lay.bbox.maxX) / 2 - 0.09;
      const cy = Math.min(lay.bbox.minY, 0) - 0.1;
      cap.paths.forEach((path, k) => {
        const pts = path.map((p) => ({ x: p.x + cx, y: p.y + cy }));
        elements.push({ unit: -1, form: `capital-${k}`, family: "mark", points: pts, order: elements.length, length: 0.15, rule: "capitalization", lesson: cap.lesson });
      });
      notes.push({ rule: "capitalization", text: "Capital marked by two short dashes under the word." });
    }
    const flags: Flag[] = [];
    if (opts.maxLesson !== undefined) {
      const seen = new Set<string>();
      const add = (f: Flag) => {
        const key = `${f.kind}:${f.id}`;
        if (!seen.has(key)) {
          seen.add(key);
          flags.push(f);
        }
      };
      for (const u of units) {
        const f = getForm(u.form ?? u.sym);
        if (f.lesson > max) add({ kind: "stroke", id: f.id, lesson: f.lesson, message: `${f.name} is not learned yet (Lesson ${f.lesson > 5 ? "6+" : f.lesson}).` });
        const rl = ruleLesson(u.rule);
        if (rl > max) add({ kind: "rule", id: u.rule, lesson: rl, message: `Rule "${RULES[u.rule]?.title ?? u.rule}" is not learned yet (Lesson ${rl > 5 ? "6+" : rl}).` });
      }
      for (const n of notes) {
        const rl = ruleLesson(n.rule);
        if (rl > max) add({ kind: "rule", id: n.rule, lesson: rl, message: `Rule "${RULES[n.rule]?.title ?? n.rule}" is not learned yet (Lesson ${rl > 5 ? "6+" : rl}).` });
      }
    }
    return {
      text,
      source: base.source,
      phonemes: base.phonemes,
      units,
      metaform: formatMetaform(units.map((u) => u.sym)),
      formMetaform: formatMetaform(units.map((u) => u.form ?? u.sym)),
      notes,
      flags,
      elements,
      bbox: lay.bbox,
      lookupId: base.lookupId,
      capitalized,
    };
  }

  /** Write one word (or a brief form). */
  writeWord(word: string, opts: EngineOptions = {}, capitalized = false): WordResult {
    return this.finish(word, this.unitsFor(word, opts), opts, capitalized);
  }

  /** Write an outline from a metaform string directly (used by overrides, tests and the gallery). */
  writeMetaform(metaform: string, label = metaform, opts: EngineOptions = {}): WordResult {
    return this.finish(label, { units: unitsFromMetaform(metaform, "write-by-sound", label, true), phonemes: [], source: "override", notes: [] }, opts);
  }

  /** Write a phrase from its words (concatenated brief forms). */
  private phraseResult(words: string[], phraseId: string, opts: EngineOptions, capitalized: boolean, display = words): WordResult {
    const units: SoundUnit[] = [];
    let offset = 0;
    for (const w of words) {
      const bf = findBriefForm(w) as BriefForm;
      for (const u of unitsFromMetaform(bf.metaform, "phrasing", w, true)) {
        units.push({ ...u, letters: [offset, offset + w.length] });
      }
      offset += w.length + 1;
    }
    const label = display.join(" ");
    return this.finish(label, { units, phonemes: [], source: "phrase", notes: [{ rule: "phrasing", text: `Phrase "${label}".` }], lookupId: phraseId }, opts, capitalized);
  }

  writeText(text: string, opts: EngineOptions = {}): TextItem[] {
    const max = opts.maxLesson ?? Infinity;
    const toks = tokenize(text);
    const items: TextItem[] = [];
    for (let k = 0; k < toks.length; k++) {
      const t = toks[k];
      if (t.kind === "break") {
        items.push({ kind: "break", start: t.start });
        continue;
      }
      if (t.kind === "number") {
        items.push({ kind: "number", text: t.text, start: t.start });
        continue;
      }
      if (t.kind === "punct") {
        if (t.mark !== "none" && MARKS[t.mark]) items.push({ kind: "mark", mark: MARKS[t.mark], text: t.text, start: t.start });
        continue;
      }
      // word: try phrases over the following run of words
      const run: string[] = [];
      for (let j = k; j < toks.length && toks[j].kind === "word"; j++) run.push((toks[j] as { text: string }).text.toLowerCase());
      const cap = /^[A-Z]/.test(t.text) && !t.sentenceStart && t.text !== "I";
      const ph = findPhrase(run, 0, max);
      if (ph && ph.words.every((w) => findBriefForm(w, max))) {
        const display = toks.slice(k, k + ph.words.length).map((x) => (x as { text: string }).text);
        items.push({ kind: "word", word: this.phraseResult(ph.words, ph.id, opts, cap, display), start: t.start });
        k += ph.words.length - 1;
        continue;
      }
      // "to" before a downstroke (Lesson 5)
      if (run[0] === "to" && run.length > 1 && max >= 5) {
        const nextTok = toks[k + 1] as { text: string };
        const next = this.unitsFor(nextTok.text, opts);
        // Test the first stroke on a resolved copy; the real forms are chosen again with the t in front.
        const probe = next.units.map((u) => ({ ...u }));
        resolveForms(probe, max);
        const firstGeo = probe.find((u) => u.sym !== "h" && u.sym !== "ing" && u.sym !== "dot");
        if (firstGeo && isDownstroke(getForm(firstGeo.form ?? firstGeo.sym))) {
          const units: SoundUnit[] = [
            { sym: "t", phonemes: [], letters: [0, 2], rule: "to-phrase" },
            ...next.units.map((u) => ({ ...u, letters: u.letters ? ([u.letters[0] + 3, u.letters[1] + 3] as [number, number]) : null })),
          ];
          const label = `${t.text} ${nextTok.text}`;
          items.push({
            kind: "word",
            word: this.finish(label, { ...next, units, notes: [{ rule: "to-phrase", text: '"to" written as t before a downstroke.' }, ...next.notes] }, opts, cap),
            start: t.start,
          });
          k += 1;
          continue;
        }
      }
      items.push({ kind: "word", word: this.writeWord(t.text, opts, cap), start: t.start });
    }
    return items;
  }
}

export const briefFormCount = BRIEF_FORMS.length;
