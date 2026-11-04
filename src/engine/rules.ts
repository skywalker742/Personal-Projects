import { LATER_LESSON, type LessonNo } from "./types";

/** Rule registry: every decision the engine makes is tagged with one of these ids. */
export interface RuleDef {
  id: string;
  lesson: LessonNo;
  title: string;
  description: string;
}

const list: RuleDef[] = [
  // Lesson 1
  { id: "write-by-sound", lesson: 1, title: "Write by sound", description: "Words are written as they sound, not as they are spelled." },
  { id: "omit-minor-vowels", lesson: 1, title: "Omit minor vowels", description: "Unstressed vowels that don't help speed or legibility are left out." },
  { id: "initial-vowel", lesson: 1, title: "Initial vowel", description: "An unstressed vowel at the start of a word is written, following its spelling." },
  { id: "a-before-r", lesson: 1, title: "a before r", description: "The sound in dare, care and pair is written with the large circle." },
  { id: "o-before-r", lesson: 1, title: "o before r", description: "The sound in store and door is written with the o hook." },
  { id: "h-dot", lesson: 1, title: "h dot", description: "h is a dot placed above the vowel that follows it." },
  { id: "circle-inside-curve", lesson: 1, title: "Circle inside a curve", description: "A circle joined to a curve is written inside the curve." },
  { id: "circle-reverse-curves", lesson: 1, title: "Circle between reverse curves", description: "Between two curves that bend opposite ways, the circle is written on the back of the first curve (inside the second)." },
  { id: "circle-outside-angle", lesson: 1, title: "Circle outside an angle", description: "Between two straight strokes that form an angle, the circle is written outside the angle." },
  { id: "circle-straight", lesson: 1, title: "Circle on a straight stroke", description: "A circle at the start or end of a straight stroke is written with a clockwise motion." },
  { id: "join-angle", lesson: 1, title: "Visible angle", description: "A stroke never doubles back along the one before it; the joint always shows an angle." },
  { id: "o-on-side", lesson: 1, title: "o hook on its side", description: "Before n, m, r or l the o hook is turned on its side, unless a downstroke comes before it." },
  // Lesson 2
  { id: "s-joining", lesson: 1, title: "Choice of s", description: "Next to a curve, s is written in the same direction as that curve; otherwise the comma s is used." },
  { id: "soft-g", lesson: 2, title: "Soft g", description: "The soft sound of g (page) is written with j." },
  // Lesson 3
  { id: "a-other-sounds", lesson: 3, title: "Other sounds of a", description: "The large circle also writes the a in had and in dark." },
  { id: "e-other-sounds", lesson: 3, title: "Other sounds of e", description: "The tiny circle also writes the i in him, the e in get, and the obscure vowel in her." },
  { id: "ing-dot", lesson: 3, title: "-ing dot", description: "-ing at the end of a word is a dot." },
  { id: "th-joining", lesson: 3, title: "Choice of th", description: "Next to a curve, th is written in the same direction as that curve; otherwise the clockwise th is used." },
  { id: "brief-form", lesson: 3, title: "Brief form", description: "A common word written with a short fixed outline." },
  { id: "phrasing", lesson: 3, title: "Phrasing", description: "Short common words are joined into one outline." },
  { id: "punctuation", lesson: 3, title: "Punctuation", description: "Shorthand has its own marks for period, question, paragraph, dash, hyphen and parentheses." },
  { id: "capitalization", lesson: 3, title: "Capitalization", description: "Two short dashes under a word mark a capital." },
  // Lesson 4
  { id: "o-other-sounds", lesson: 4, title: "Other sounds of o", description: "The o hook also writes the vowel in stock and in cause." },
  // Lesson 5
  { id: "ses", lesson: 5, title: "ses", description: "The sound ses (sis, sez) is written by joining the two forms of s." },
  { id: "to-phrase", lesson: 5, title: "to in phrases", description: "In phrases, to is written with t before a downstroke." },
  { id: "x", lesson: 5, title: "x", description: "x is an s written with a slight backward slant." },
  // Not covered by Lessons 1–5
  { id: "later-sound", lesson: LATER_LESSON, title: "Sound from a later lesson", description: "This sound is taught after Lesson 5; the engine shows an approximation." },
  { id: "override", lesson: 1, title: "Hand-tuned outline", description: "This word's outline comes from the override dictionary." },
  { id: "guessed-pronunciation", lesson: 1, title: "Guessed pronunciation", description: "The word is not in the pronouncing dictionary; its sounds were guessed from the spelling." },
];

export const RULES: Record<string, RuleDef> = Object.fromEntries(list.map((r) => [r.id, r]));

export function ruleLesson(id: string): LessonNo {
  return RULES[id]?.lesson ?? LATER_LESSON;
}
