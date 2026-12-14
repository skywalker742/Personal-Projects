import { STROKES, SYMBOL_FORMS } from "./strokes";

/**
 * Metaform: the plain-text stroke notation (SPEC §4).
 *
 *   "s-a-f"     safe        sound-level symbols, joined by "-"
 *   "s2-p-a-r"  spare       a form id ("s2") pins a specific stroke form
 *   "h-a"       hay         h is the dot above the following vowel
 *   "t-r-o-ing" throwing    "ing" is the -ing dot
 *
 * Symbols: a e i o (vowels) · s f v p b k g r l n m t d sh ch j th x h ing dot
 * Forms:   s1 s2 th1 th2 o_side x1 x2 (and every symbol itself)
 */

export interface MetaToken {
  /** Symbol, e.g. "s". */
  sym: string;
  /** Form id if the token pinned one ("s2"), else undefined. */
  form?: string;
}

export class MetaformError extends Error {}

export function parseMetaform(text: string): MetaToken[] {
  const parts = text
    .trim()
    .split(/\s*-\s*/)
    .filter((p) => p.length > 0);
  if (parts.length === 0) throw new MetaformError("Empty metaform");
  return parts.map((p) => {
    const tok = p.toLowerCase();
    if (SYMBOL_FORMS[tok]) return { sym: tok };
    const form = STROKES[tok];
    if (form) return { sym: form.symbol, form: form.id };
    throw new MetaformError(`Unknown metaform symbol "${p}" in "${text}"`);
  });
}

export function isValidMetaform(text: string): boolean {
  try {
    parseMetaform(text);
    return true;
  } catch {
    return false;
  }
}

export function formatMetaform(syms: string[]): string {
  return syms.join("-");
}
