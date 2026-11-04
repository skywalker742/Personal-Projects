/**
 * Brief forms and phrases (SPEC §5). Outlines are metaform strings and are
 * checked before any sound-based rule. `words` lists every English word the
 * outline stands for.
 */

export interface BriefForm {
  id: string;
  words: string[];
  metaform: string;
  lesson: number;
}

export interface Phrase {
  id: string;
  /** Words in order, lower case. */
  words: string[];
  metaform: string;
  lesson: number;
}

export const BRIEF_FORMS: BriefForm[] = [
  // Lesson 3
  { id: "can", words: ["can"], metaform: "k", lesson: 3 },
  { id: "cannot", words: ["cannot"], metaform: "k-n", lesson: 3 },
  { id: "go", words: ["go", "good"], metaform: "g", lesson: 3 },
  { id: "are", words: ["are", "our", "hour"], metaform: "r", lesson: 3 },
  { id: "will", words: ["will", "well"], metaform: "l", lesson: 3 },
  { id: "in", words: ["in", "not"], metaform: "n", lesson: 3 },
  { id: "am", words: ["am", "more"], metaform: "m", lesson: 3 },
  { id: "at", words: ["at", "it"], metaform: "t", lesson: 3 },
  { id: "would", words: ["would"], metaform: "d", lesson: 3 },
  { id: "a", words: ["a", "an"], metaform: "dot", lesson: 3 },
  { id: "the", words: ["the"], metaform: "th1", lesson: 3 },
  { id: "i", words: ["i"], metaform: "i", lesson: 3 },
  { id: "he", words: ["he"], metaform: "e", lesson: 3 },
  // Lesson 4
  { id: "put", words: ["put"], metaform: "p", lesson: 4 },
  { id: "be", words: ["be", "by"], metaform: "b", lesson: 4 },
  { id: "have", words: ["have"], metaform: "v", lesson: 4 },
  { id: "shall", words: ["shall", "ship"], metaform: "sh", lesson: 4 },
  { id: "which", words: ["which"], metaform: "ch", lesson: 4 },
  { id: "could", words: ["could"], metaform: "k-d", lesson: 4 },
  { id: "of", words: ["of"], metaform: "o", lesson: 4 },
  { id: "with", words: ["with"], metaform: "th_with", lesson: 4 },
  { id: "is", words: ["is", "his"], metaform: "s1", lesson: 4 },
  { id: "for", words: ["for"], metaform: "f", lesson: 4 },
  { id: "their", words: ["their", "there"], metaform: "th2", lesson: 4 },
  { id: "but", words: ["but"], metaform: "b-t", lesson: 4 },
];

const p = (text: string, metaform: string, lesson: number): Phrase => ({
  id: text.toLowerCase().replace(/\s+/g, "-"),
  words: text.toLowerCase().split(/\s+/),
  metaform,
  lesson,
});

export const PHRASES: Phrase[] = [
  // Lesson 3
  p("I can", "i-k", 3),
  p("I cannot", "i-k-n", 3),
  p("he can", "e-k", 3),
  p("he cannot", "e-k-n", 3),
  p("I will", "i-l", 3),
  p("I am", "i-m", 3),
  p("in the", "n-th1", 3),
  p("in it", "n-t", 3),
  p("at the", "t-th1", 3),
  // Lesson 4
  p("of the", "o-th1", 4),
  p("of their", "o-th2", 4),
  p("of his", "o-s1", 4),
  p("of which", "o-ch", 4),
  p("for the", "f-th1", 4),
  p("for their", "f-th2", 4),
  p("for which", "f-ch", 4),
  p("with the", "th_with-th1", 4),
  p("I could", "i-k-d", 4),
  p("I could not", "i-k-d-n", 4),
  p("I could be", "i-k-d-b", 4),
  p("I could have", "i-k-d-v", 4),
  p("I will have", "i-l-v", 4),
  p("I will be", "i-l-b", 4),
  p("I shall have", "i-sh-v", 4),
  p("I shall be", "i-sh-b", 4),
  p("I shall not be", "i-sh-n-b", 4),
  p("I shall not have", "i-sh-n-v", 4),
];

/** "to" + a word starting with a downstroke is phrased by rule (Lesson 5); these are the spec's examples. */
export const TO_PHRASE_EXAMPLES = ["to be", "to have", "to say", "to pay", "to buy", "to show", "to change"];

const briefIndex = new Map<string, BriefForm>();
for (const b of BRIEF_FORMS) for (const w of b.words) briefIndex.set(w, b);

export function findBriefForm(word: string, maxLesson = Infinity): BriefForm | undefined {
  const b = briefIndex.get(word.toLowerCase());
  return b && b.lesson <= maxLesson ? b : undefined;
}

export const MAX_PHRASE_WORDS = Math.max(...PHRASES.map((ph) => ph.words.length));

/** Longest phrase starting at words[start]. */
export function findPhrase(words: string[], start: number, maxLesson = Infinity): Phrase | undefined {
  let best: Phrase | undefined;
  for (const ph of PHRASES) {
    if (ph.lesson > maxLesson) continue;
    if (best && best.words.length >= ph.words.length) continue;
    if (ph.words.every((w, i) => words[start + i] === w)) best = ph;
  }
  return best;
}
