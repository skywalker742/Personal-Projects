/**
 * Shared engine types. Geometry is in "line units": 1 = the distance between
 * two ruled lines in a shorthand notebook. y points UP (converted to SVG at the end).
 */

export type Family = "straight" | "curve" | "circle" | "hook" | "dot";

export interface Point {
  x: number;
  y: number;
}

/** A lesson number. 99 = "after Lesson 5" (not covered by the current lessons). */
export type LessonNo = number;
export const LATER_LESSON = 99;

export interface StrokeForm {
  /** Form id used in resolved metaforms, e.g. "s1", "th2", "o_side". */
  id: string;
  /** Metaform symbol this form writes, e.g. "s" for both s1 and s2. */
  symbol: string;
  /** Human name, e.g. "comma s". */
  name: string;
  /** Sounds this stroke stands for (plain spelling-ish labels). */
  sounds: string[];
  family: Family;
  lesson: LessonNo;
  /** Chord direction in degrees, y-up; 0 = rightward, 90 = up, -90 = down. */
  angle?: number;
  /** Chord length in line units (curves, straights, hooks). */
  size?: number;
  /** Total turning of the pen in degrees; + = counter-clockwise, - = clockwise. 0 = straight. */
  curvature?: number;
  /** -1..1. >0 puts more of the bend near the end of the stroke, <0 near the start. */
  skew?: number;
  /** 0..1. 0 = circular arc; 1 = bend concentrated in the middle (flatter ends). */
  flat?: number;
  /** Circles: radius in line units. */
  radius?: number;
  /** Circles: draw as a "broken" circle (long i). */
  broken?: boolean;
  /** Extra rotation (degrees) applied after shaping, e.g. x = backward-slanted s. */
  slant?: number;
  /** Notes for the gallery / breakdown panel. */
  note?: string;
}

/** One Gregg sound unit produced from phonemes (before choosing stroke forms). */
export interface SoundUnit {
  /** Metaform symbol: "a", "e", "s", "th", "ing", ... */
  sym: string;
  /** ARPAbet phonemes this unit came from (may be empty for brief forms). */
  phonemes: string[];
  /** Letter span [start, end) in the source word, or null if unknown. */
  letters: [number, number] | null;
  /** Id of the rule that produced this unit. */
  rule: string;
  /** Resolved stroke form id (set by the forms step). */
  form?: string;
  /** Extra rule ids applied to this unit (e.g. joining choice). */
  extraRules?: string[];
}

export interface RuleNote {
  rule: string;
  text: string;
  /** Unit index the note is about, if any. */
  unit?: number;
}

export interface Flag {
  kind: "stroke" | "rule" | "briefForm" | "phrase" | "pronunciation" | "unknown";
  id: string;
  lesson: LessonNo;
  message: string;
}

export type WordSource = "phrase" | "briefForm" | "override" | "rules" | "fallback" | "punctuation" | "literal";

/** A placed, drawable element of an outline. */
export interface PlacedElement {
  /** Index into WordResult.units (or -1 for marks like capitalization). */
  unit: number;
  form: string;
  family: Family | "mark";
  /** Points in line units (y up). For dots: a single point. */
  points: Point[];
  /** For dots/marks. */
  radius?: number;
  /** Writing order. */
  order: number;
  /** Length in line units (for animation timing). */
  length: number;
  rule: string;
  lesson: LessonNo;
  /** For circles: center (used to place h dots). */
  center?: Point;
}

export interface WordResult {
  /** The original text of the token (may be several words for a phrase). */
  text: string;
  source: WordSource;
  phonemes: string[];
  units: SoundUnit[];
  /** Sound-level metaform, e.g. "s-a-f". */
  metaform: string;
  /** Resolved metaform with forms, e.g. "s1-a-f". */
  formMetaform: string;
  notes: RuleNote[];
  flags: Flag[];
  elements: PlacedElement[];
  /** Bounding box in line units, after the baseline shift (baseline = y 0). */
  bbox: { minX: number; minY: number; maxX: number; maxY: number };
  /** Brief form / phrase / override id if used. */
  lookupId?: string;
  /** True when the token starts with a capital letter that should be marked. */
  capitalized?: boolean;
}

export interface EngineOptions {
  /** Only use material introduced up to this lesson. Undefined = everything. */
  maxLesson?: number;
}

/** Pronunciation lookup: lower-case word → list of ARPAbet pronunciations. */
export type PronounceFn = (word: string) => string[][] | undefined;
