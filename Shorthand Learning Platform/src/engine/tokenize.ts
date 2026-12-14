/** Tokenize text into words, numbers and punctuation marks. */

export type Token =
  | { kind: "word"; text: string; start: number; sentenceStart: boolean }
  | { kind: "number"; text: string; start: number }
  | { kind: "punct"; mark: string; text: string; start: number }
  | { kind: "break"; start: number };

const PUNCT: Record<string, string> = {
  ".": "period",
  "?": "question",
  "(": "parenOpen",
  ")": "parenClose",
  "—": "dash",
  "–": "dash",
};

export function tokenize(text: string): Token[] {
  const out: Token[] = [];
  const re = /(\n\s*\n)|([A-Za-z]+(?:'[A-Za-z]+)?)|(\d+(?:[.,]\d+)*)|(--|—|–)|(-)|([.?()])|([,;:!"“”‘’])|(\s+)/g;
  let m: RegExpExecArray | null;
  let sentenceStart = true;
  let prevWord = false;
  while ((m = re.exec(text))) {
    const start = m.index;
    if (m[1]) {
      out.push({ kind: "break", start });
      out.push({ kind: "punct", mark: "paragraph", text: "¶", start });
      sentenceStart = true;
      prevWord = false;
    } else if (m[2]) {
      out.push({ kind: "word", text: m[2], start, sentenceStart });
      sentenceStart = false;
      prevWord = true;
    } else if (m[3]) {
      out.push({ kind: "number", text: m[3], start });
      sentenceStart = false;
      prevWord = false;
    } else if (m[4]) {
      out.push({ kind: "punct", mark: "dash", text: m[4], start });
      prevWord = false;
    } else if (m[5]) {
      // a hyphen between words; a lone "-" with spaces is a dash
      const before = text[start - 1];
      const after = text[start + 1];
      const inWord = prevWord && before && /[A-Za-z]/.test(before) && after && /[A-Za-z]/.test(after);
      out.push({ kind: "punct", mark: inWord ? "hyphen" : "dash", text: "-", start });
      prevWord = false;
    } else if (m[6]) {
      const mark = PUNCT[m[6]];
      out.push({ kind: "punct", mark, text: m[6], start });
      if (mark === "period" || mark === "question") sentenceStart = true;
      prevWord = false;
    } else if (m[7]) {
      if (m[7] === "!") sentenceStart = true;
      // commas, quotes etc. are not written in these lessons; they break phrases
      out.push({ kind: "punct", mark: "none", text: m[7], start });
      prevWord = false;
    } else {
      // whitespace
    }
  }
  return out;
}
