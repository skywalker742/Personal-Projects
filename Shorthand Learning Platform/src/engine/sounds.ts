import { base, isVowel, stress } from "./phonemes";
import type { RuleNote, SoundUnit } from "./types";

/**
 * Phonemes → Gregg sound units (SPEC §5). Each unit records the phonemes and
 * letters it came from and the rule that produced it.
 */

const CONSONANTS: Record<string, string> = {
  P: "p", B: "b", T: "t", D: "d", K: "k", G: "g", F: "f", V: "v", S: "s", Z: "s",
  SH: "sh", ZH: "sh", CH: "ch", JH: "j", TH: "th", DH: "th", M: "m", N: "n",
  L: "l", R: "r", HH: "h", W: "w", Y: "y", NG: "ng",
};

export interface SoundsResult {
  units: SoundUnit[];
  notes: RuleNote[];
}

export function phonemesToSounds(word: string, phonemes: string[], spans: [number, number][]): SoundsResult {
  const w = word.toLowerCase();
  const units: SoundUnit[] = [];
  const notes: RuleNote[] = [];
  const letters = (i: number): [number, number] | null => spans[i] ?? null;
  const spelled = (i: number) => {
    const s = spans[i];
    return s ? w.slice(s[0], s[1]) : "";
  };
  const push = (sym: string, phIdx: number[], rule: string) => {
    const ls = phIdx.map(letters).filter((x): x is [number, number] => !!x);
    const span: [number, number] | null = ls.length ? [Math.min(...ls.map((l) => l[0])), Math.max(...ls.map((l) => l[1]))] : null;
    units.push({ sym, phonemes: phIdx.map((i) => phonemes[i]), letters: span, rule });
  };
  const note = (rule: string, text: string) => notes.push({ rule, text, unit: units.length - 1 });

  const n = phonemes.length;
  for (let i = 0; i < n; i++) {
    const ph = phonemes[i];
    const b = base(ph);
    const st = stress(ph);
    const next = i + 1 < n ? base(phonemes[i + 1]) : undefined;
    const sp = spelled(i);

    if (!isVowel(ph)) {
      // x: K S spelled with x
      if (b === "K" && next === "S" && (sp.includes("x") || spelled(i + 1).includes("x"))) {
        push("x", [i, i + 1], "x");
        i += 1;
        continue;
      }
      if (b === "G" && next === "Z" && (sp.includes("x") || spelled(i + 1).includes("x"))) {
        push("x", [i, i + 1], "x");
        i += 1;
        continue;
      }
      if (b === "NG") {
        push("ng", [i], "later-sound");
        note("later-sound", "ng is taught after Lesson 5; shown approximately.");
        continue;
      }
      const sym = CONSONANTS[b];
      if (!sym) continue;
      if (sym === "w" || sym === "y") {
        push(sym, [i], "later-sound");
        note("later-sound", `${sym} is taught after Lesson 5; shown approximately.`);
        continue;
      }
      if (b === "JH" && sp.startsWith("g")) {
        push("j", [i], "soft-g");
        continue;
      }
      push(sym, [i], b === "HH" ? "h-dot" : "write-by-sound");
      continue;
    }

    // -ing at the end of the word
    if ((b === "IH" || b === "IY") && next === "NG" && i + 2 === n) {
      push("ing", [i, i + 1], "ing-dot");
      i += 1;
      continue;
    }

    const initial = i === 0;
    switch (b) {
      case "EY":
        push("a", [i], "write-by-sound");
        break;
      case "AE":
        push("a", [i], "a-other-sounds");
        break;
      case "AA":
        if (sp.includes("o") || sp.startsWith("au") || sp.startsWith("aw")) push("o", [i], "o-other-sounds");
        else push("a", [i], "a-other-sounds");
        break;
      case "AO":
        if (next === "R") push("o", [i], "o-before-r");
        else push("o", [i], "o-other-sounds");
        break;
      case "OW":
        push("o", [i], "write-by-sound");
        break;
      case "IY":
        push("e", [i], "write-by-sound");
        break;
      case "IH":
        if (next === "R") push("e", [i], "write-by-sound");
        else push("e", [i], "e-other-sounds");
        break;
      case "EH":
        if (next === "R" && sp.includes("a")) push("a", [i], "a-before-r");
        else push("e", [i], "e-other-sounds");
        break;
      case "ER":
        if (st === 0) {
          push("r", [i], "omit-minor-vowels");
          note("omit-minor-vowels", "Unstressed vowel before r omitted.");
        } else {
          push("e", [i], "e-other-sounds");
          push("r", [i], "write-by-sound");
        }
        break;
      case "AY":
        push("i", [i], "write-by-sound");
        break;
      case "AH":
        if (st === 0) {
          const letter = sp.replace(/[^aeiouy]/g, "")[0] ?? "";
          if (initial) {
            const sym = letter === "a" ? "a" : letter === "o" ? "o" : letter === "e" || letter === "i" ? "e" : "";
            if (sym) {
              push(sym, [i], "initial-vowel");
              break;
            }
          }
          const beforeFinalN = next === "N" && i + 2 === n;
          if ((letter === "i" || letter === "y" || (letter === "e" && !beforeFinalN)) && i > 0) {
            push("e", [i], "e-other-sounds");
          } else {
            // omitted minor vowel: keep a note but no stroke
            notes.push({ rule: "omit-minor-vowels", text: `Unstressed vowel "${sp || "?"}" omitted.` });
          }
        } else {
          push("u", [i], "later-sound");
          note("later-sound", "The short u (as in up) is taught after Lesson 5; shown with the oo hook.");
        }
        break;
      case "AW":
        push("a", [i], "later-sound");
        push("u", [i], "later-sound");
        note("later-sound", "The ow sound is taught after Lesson 5; shown approximately.");
        break;
      case "OY":
        push("o", [i], "later-sound");
        push("e", [i], "later-sound");
        note("later-sound", "The oi sound is taught after Lesson 5; shown approximately.");
        break;
      case "UW":
      case "UH":
        push("u", [i], "later-sound");
        note("later-sound", "The oo sound is taught after Lesson 5; shown with the oo hook.");
        break;
      default:
        break;
    }
  }

  // ses: s/x + unstressed vowel circle + s → join two s forms (Lesson 5)
  for (let k = 0; k + 2 < units.length; k++) {
    const a = units[k];
    const v = units[k + 1];
    const c = units[k + 2];
    const unstressed = v.phonemes.length === 1 && stress(v.phonemes[0]) === 0;
    if ((a.sym === "s" || a.sym === "x") && v.sym === "e" && unstressed && c.sym === "s") {
      units.splice(k + 1, 1);
      c.rule = "ses";
      c.phonemes = [...v.phonemes, ...c.phonemes];
      if (v.letters && c.letters) c.letters = [v.letters[0], c.letters[1]];
      notes.push({ rule: "ses", text: "ses: the two forms of s are joined; the vowel between them is not written." });
    }
  }
  // ses when the vowel was already omitted (s + s)
  for (let k = 0; k + 1 < units.length; k++) {
    if ((units[k].sym === "s" || units[k].sym === "x") && units[k + 1].sym === "s" && units[k + 1].rule !== "ses") {
      units[k + 1].rule = "ses";
    }
  }
  return { units, notes };
}
