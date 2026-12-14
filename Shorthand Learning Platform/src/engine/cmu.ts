import type { PronounceFn } from "./types";

/** Build a PronounceFn from the cmu-pronouncing-dictionary object. */
export function pronouncerFromDictionary(dict: Record<string, string>): PronounceFn {
  return (word: string) => {
    const w = word.toLowerCase();
    const out: string[][] = [];
    for (let i = 1; i < 6; i++) {
      const key = i === 1 ? w : `${w}(${i})`;
      const v = dict[key];
      if (!v) break;
      out.push(v.split("#")[0].trim().split(/\s+/));
    }
    return out.length ? out : undefined;
  };
}

let loading: Promise<PronounceFn> | null = null;

/** Lazy-load the CMU dictionary (≈4.7 MB) in a separate chunk. */
export function loadCmu(): Promise<PronounceFn> {
  loading ??= import("cmu-pronouncing-dictionary").then((m) => pronouncerFromDictionary(m.dictionary));
  return loading;
}
