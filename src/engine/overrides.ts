/**
 * Hand-tuned outlines for words the general rules get wrong (SPEC §4).
 * Each entry is a metaform plus the reason it's needed. Every override is
 * listed in TODO-REVIEW.md so the general rules can be improved later.
 *
 * Lesson for an override = the highest lesson of the strokes it uses.
 */

export interface Override {
  metaform: string;
  reason: string;
}

export const OVERRIDES: Record<string, Override> = {
  says: { metaform: "s1-s2", reason: "CMU gives a stressed vowel (S EH Z); the manual writes says as joined s-s, like -ses." },
  tear: { metaform: "t-a-r", reason: "Two pronunciations; the manual shows both. Default to the 'rip' sense (large circle)." },
  read: { metaform: "r-e-d", reason: "CMU lists the past tense first; either way the outline is r-e-d." },
  lead: { metaform: "l-e-d", reason: "CMU lists the metal first; the manual's lead is l-e-d (either way the tiny circle)." },
};

export function findOverride(word: string): Override | undefined {
  return OVERRIDES[word.toLowerCase()];
}
