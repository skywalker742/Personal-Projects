import { base } from "./phonemes";

/**
 * Align phonemes to letters so each stroke can point back at the letters it
 * came from (for hover highlighting). Dynamic programming over a table of
 * common spellings for each ARPAbet phoneme; silent letters attach to the
 * previous phoneme.
 */

const G: Record<string, string[]> = {
  AA: ["a", "o", "ah", "au", "aw", "al", "ow"],
  AE: ["a", "ai", "au"],
  AH: ["a", "e", "i", "o", "u", "ou", "io", "ia", "oo", "y"],
  AO: ["o", "a", "au", "aw", "ou", "oa", "al", "augh", "ough", "oo", "ar"],
  AW: ["ou", "ow", "au", "ough", "o"],
  AY: ["i", "y", "ie", "igh", "ai", "ye", "ei", "uy", "eye", "ey", "ui", "is"],
  EH: ["e", "ea", "a", "ai", "ie", "ay", "ei", "u", "ae"],
  ER: ["er", "ir", "ur", "ear", "or", "our", "ar", "yr", "re", "r", "err", "urr", "ure", "ere"],
  EY: ["a", "ai", "ay", "ei", "ey", "ea", "eigh", "aigh", "e", "ae", "au"],
  IH: ["i", "y", "e", "ui", "ee", "ie", "a", "u"],
  IY: ["e", "ee", "ea", "y", "ie", "ei", "i", "ey", "eo", "oe", "ae"],
  OW: ["o", "oa", "ow", "oe", "ough", "ew", "eau", "ou", "au", "oo"],
  OY: ["oi", "oy"],
  UH: ["oo", "u", "ou", "o"],
  UW: ["oo", "u", "ew", "ue", "o", "ou", "ui", "wo", "eu", "ough"],
  B: ["b", "bb"],
  CH: ["ch", "tch", "t", "c"],
  D: ["d", "dd", "ed"],
  DH: ["th"],
  F: ["f", "ff", "ph", "gh"],
  G: ["g", "gg", "gu", "gh"],
  HH: ["h", "wh"],
  JH: ["j", "g", "dg", "ge", "gg", "di", "d"],
  K: ["k", "c", "ck", "ch", "q", "cc", "qu", "x"],
  L: ["l", "ll", "le"],
  M: ["m", "mm", "mb", "mn"],
  N: ["n", "nn", "kn", "gn", "pn"],
  NG: ["ng", "n"],
  P: ["p", "pp"],
  R: ["r", "rr", "wr", "rh"],
  S: ["s", "ss", "c", "sc", "ce", "se", "ps", "z", "x"],
  SH: ["sh", "ti", "ci", "s", "ss", "ch", "si", "ce"],
  T: ["t", "tt", "ed", "th", "pt"],
  TH: ["th"],
  V: ["v", "f", "ve"],
  W: ["w", "u", "wh", "o"],
  Y: ["y", "i", "j"],
  Z: ["z", "s", "zz", "ss", "x", "se", "ze", "es"],
  ZH: ["s", "g", "si", "z"],
};

const SILENT_CHEAP = new Set(["e", "h", "w", "u", "g", "b", "k", "l", "t", "a", "i", "o"]);

/**
 * Returns, for each phoneme, a [start, end) letter span (end may equal start
 * when the phoneme has no letters of its own).
 */
export function alignPhonemes(word: string, phonemes: string[]): [number, number][] {
  const w = word.toLowerCase();
  const n = phonemes.length;
  const L = w.length;
  const INF = 1e9;
  // cost[i][j]: best cost having consumed i phonemes and j letters
  const cost: number[][] = Array.from({ length: n + 1 }, () => new Array(L + 1).fill(INF));
  const back: ([number, number, "ph" | "skip"] | null)[][] = Array.from({ length: n + 1 }, () => new Array(L + 1).fill(null));
  cost[0][0] = 0;
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= L; j++) {
      const c = cost[i][j];
      if (c >= INF) continue;
      // skip a letter (silent)
      if (j < L) {
        const sc = c + (SILENT_CHEAP.has(w[j]) ? 1 : 2.5);
        if (sc < cost[i][j + 1]) {
          cost[i][j + 1] = sc;
          back[i][j + 1] = [i, j, "skip"];
        }
      }
      if (i < n) {
        const p = base(phonemes[i]);
        const opts = G[p] ?? [];
        for (const g of opts) {
          if (w.startsWith(g, j)) {
            const nc = c - 0.01 * g.length; // prefer longer spellings slightly
            if (nc < cost[i + 1][j + g.length]) {
              cost[i + 1][j + g.length] = nc;
              back[i + 1][j + g.length] = [i, j, "ph"];
            }
          }
        }
        // phoneme with no letters (e.g. the S in x handled above; this is a fallback)
        const ec = c + 3;
        if (ec < cost[i + 1][j]) {
          cost[i + 1][j] = ec;
          back[i + 1][j] = [i, j, "ph"];
        }
      }
    }
  }
  const spans: [number, number][] = new Array(n).fill(null).map(() => [0, 0] as [number, number]);
  let i = n;
  let j = L;
  let pendingSilentEnd = -1;
  while (i > 0 || j > 0) {
    const b = back[i][j];
    if (!b) break;
    const [pi, pj, kind] = b;
    if (kind === "skip") {
      if (pendingSilentEnd < 0) pendingSilentEnd = j;
    } else {
      const end = pendingSilentEnd >= 0 ? pendingSilentEnd : j;
      spans[pi] = [pj, end];
      pendingSilentEnd = -1;
    }
    i = pi;
    j = pj;
  }
  // Leading silent letters attach to the first phoneme.
  if (n > 0 && pendingSilentEnd >= 0) spans[0] = [0, Math.max(spans[0][1], pendingSilentEnd)];
  return spans;
}
