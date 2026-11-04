import type { PronounceFn } from "./types";

/**
 * Pronunciation step: CMU dictionary first, then a small spelling-based guesser
 * for unknown words. Returned phonemes are ARPAbet with stress digits on vowels.
 */

export interface Pronunciation {
  phonemes: string[];
  source: "cmu" | "fallback";
}

export function pronounce(word: string, lookup: PronounceFn | undefined): Pronunciation {
  const w = word.toLowerCase();
  const found = lookup?.(w);
  if (found && found.length) return { phonemes: found[0], source: "cmu" };
  return { phonemes: guessPhonemes(w), source: "fallback" };
}

export const VOWELS = new Set(["AA", "AE", "AH", "AO", "AW", "AY", "EH", "ER", "EY", "IH", "IY", "OW", "OY", "UH", "UW"]);

export function base(ph: string): string {
  return ph.replace(/[0-2]$/, "");
}
export function stress(ph: string): number {
  const m = ph.match(/([0-2])$/);
  return m ? Number(m[1]) : -1;
}
export function isVowel(ph: string): boolean {
  return VOWELS.has(base(ph));
}

// ---------------------------------------------------------------------------
// Fallback: very small letter-to-sound guesser. Good enough to draw something
// plausible for names and made-up words; such words are flagged.

const LONG: Record<string, string> = { a: "EY1", e: "IY1", i: "AY1", o: "OW1", u: "UW1", y: "AY1" };
const SHORT: Record<string, string> = { a: "AE1", e: "EH1", i: "IH1", o: "AA1", u: "AH1", y: "IH1" };

const DIGRAPHS: [string, string[]][] = [
  ["tch", ["CH"]], ["igh", ["AY1"]], ["eigh", ["EY1"]], ["ough", ["OW1"]],
  ["sh", ["SH"]], ["ch", ["CH"]], ["th", ["TH"]], ["ph", ["F"]], ["ck", ["K"]], ["qu", ["K", "W"]],
  ["wh", ["W"]], ["ng", ["NG"]], ["kn", ["N"]], ["wr", ["R"]], ["gh", []],
  ["ee", ["IY1"]], ["ea", ["IY1"]], ["oo", ["UW1"]], ["ai", ["EY1"]], ["ay", ["EY1"]],
  ["oa", ["OW1"]], ["ow", ["OW1"]], ["ou", ["AW1"]], ["oi", ["OY1"]], ["oy", ["OY1"]],
  ["au", ["AO1"]], ["aw", ["AO1"]], ["ie", ["IY1"]], ["ei", ["IY1"]], ["ew", ["UW1"]],
  ["ar", ["AA1", "R"]], ["er", ["ER0"]], ["ir", ["ER1"]], ["ur", ["ER1"]], ["or", ["AO1", "R"]],
];

const CONS: Record<string, string[]> = {
  b: ["B"], d: ["D"], f: ["F"], h: ["HH"], j: ["JH"], k: ["K"], l: ["L"], m: ["M"], n: ["N"],
  p: ["P"], r: ["R"], s: ["S"], t: ["T"], v: ["V"], w: ["W"], x: ["K", "S"], z: ["Z"], q: ["K"],
};

export function guessPhonemes(word: string): string[] {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  const out: string[] = [];
  let i = 0;
  const isV = (c: string | undefined) => !!c && "aeiouy".includes(c);
  while (i < w.length) {
    const rest = w.slice(i);
    // silent final e
    if (rest === "e" && i > 0) break;
    const dg = DIGRAPHS.find(([g]) => rest.startsWith(g));
    if (dg) {
      out.push(...dg[1]);
      i += dg[0].length;
      continue;
    }
    const c = w[i];
    const next = w[i + 1];
    if (c === "c") out.push(next && "eiy".includes(next) ? "S" : "K");
    else if (c === "g") out.push(next && "eiy".includes(next) ? "JH" : "G");
    else if (c === "y" && i === 0) out.push("Y");
    else if (isV(c)) {
      // magic e: V C e(end)
      const magic = !isV(w[i + 1]) && w[i + 1] !== undefined && w[i + 2] === "e" && i + 3 === w.length;
      if (c === "y" && i === w.length - 1) out.push(i <= 2 ? "AY1" : "IY0");
      else out.push(magic ? LONG[c] : SHORT[c]);
    } else if (CONS[c]) {
      if (out.length && out[out.length - 1] === CONS[c][0] && CONS[c].length === 1) {
        // doubled consonant
      } else out.push(...CONS[c]);
    }
    i += 1;
  }
  return out;
}
