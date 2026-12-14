import { describe, expect, it } from "vitest";
import { nodeEngine as engine } from "./testing/node";
import { REFERENCE_GROUPS, SPEC_EXAMPLES, TO_PHRASES } from "./data/referenceWords";
import { BRIEF_FORMS, PHRASES } from "./briefForms";
import { OVERRIDES } from "./overrides";
import { parseMetaform, isValidMetaform } from "./metaform";
import { STROKES } from "./strokes";
import { tokenize } from "./tokenize";
import { RULES } from "./rules";

describe("metaform", () => {
  it("parses symbols and pinned forms", () => {
    expect(parseMetaform("s-a-f")).toEqual([{ sym: "s" }, { sym: "a" }, { sym: "f" }]);
    expect(parseMetaform("s2-p")).toEqual([{ sym: "s", form: "s2" }, { sym: "p" }]);
    expect(parseMetaform("t-r-o-ing").map((t) => t.sym)).toEqual(["t", "r", "o", "ing"]);
  });
  it("rejects unknown symbols", () => {
    expect(() => parseMetaform("s-q-f")).toThrow(/Unknown metaform symbol "q"/);
    expect(isValidMetaform("")).toBe(false);
  });
  it("all brief forms, phrases and overrides are valid metaforms", () => {
    for (const b of BRIEF_FORMS) expect(isValidMetaform(b.metaform), b.id).toBe(true);
    for (const p of PHRASES) expect(isValidMetaform(p.metaform), p.id).toBe(true);
    for (const [w, o] of Object.entries(OVERRIDES)) expect(isValidMetaform(o.metaform), w).toBe(true);
  });
});

describe("stroke data", () => {
  it("every stroke has the numbers its family needs", () => {
    for (const f of Object.values(STROKES)) {
      if (f.family === "circle" || f.family === "dot") expect(f.radius, f.id).toBeGreaterThan(0);
      else {
        expect(f.size, f.id).toBeGreaterThan(0);
        expect(typeof f.angle, f.id).toBe("number");
      }
    }
  });
  it("pairs share a shape and differ in length", () => {
    const pairs = [["f", "v"], ["p", "b"], ["k", "g"], ["r", "l"], ["n", "m"], ["t", "d"]];
    for (const [a, b] of pairs) {
      expect(STROKES[a].angle).toBe(STROKES[b].angle);
      expect(STROKES[a].size!).toBeLessThan(STROKES[b].size!);
    }
    expect(STROKES.sh.size!).toBeLessThan(STROKES.ch.size!);
    expect(STROKES.ch.size!).toBeLessThan(STROKES.j.size!);
  });
});

describe("tokenize", () => {
  it("splits words and punctuation", () => {
    const t = tokenize("I see. Can he?");
    expect(t.map((x) => x.kind)).toEqual(["word", "word", "punct", "word", "word", "punct"]);
  });
});

describe("reference words (manual Lessons 1–5)", () => {
  for (const grp of REFERENCE_GROUPS) {
    describe(`Lesson ${grp.lesson}, page ${grp.page}`, () => {
      for (const { word, expected } of grp.words) {
        it(`${word} → ${expected}`, () => {
          expect(engine.writeWord(word).metaform).toBe(expected);
        });
      }
    });
  }
  for (const { word, expected } of SPEC_EXAMPLES) {
    it(`spec example ${word} → ${expected}`, () => expect(engine.writeWord(word).metaform).toBe(expected));
  }
});

describe("brief forms and phrases", () => {
  it("brief forms are looked up before rules", () => {
    expect(engine.writeWord("can").metaform).toBe("k");
    expect(engine.writeWord("good").metaform).toBe("g");
    expect(engine.writeWord("the").formMetaform).toBe("th1");
    expect(engine.writeWord("the").source).toBe("briefForm");
  });
  it("phrases are concatenated brief forms", () => {
    for (const p of PHRASES) {
      const items = engine.writeText(p.words.join(" "));
      expect(items.length, p.id).toBe(1);
      const w = items[0].kind === "word" ? items[0].word : null;
      expect(w?.formMetaform, p.id).toBe(p.metaform);
    }
  });
  for (const { text, expected } of TO_PHRASES) {
    it(`"${text}" → ${expected}`, () => {
      const items = engine.writeText(text);
      expect(items.length).toBe(1);
      expect(items[0].kind === "word" && items[0].word.metaform).toBe(expected);
    });
  }
  it("does not phrase 'to' before a non-downstroke", () => {
    expect(engine.writeText("to me").length).toBe(2);
  });
});

describe("lesson-aware mode", () => {
  it("flags strokes from later lessons", () => {
    const w = engine.writeWord("pay", { maxLesson: 1 });
    expect(w.flags.some((f) => f.kind === "stroke" && f.id === "p")).toBe(true);
    expect(engine.writeWord("safe", { maxLesson: 1 }).flags).toEqual([]);
  });
  it("skips brief forms that aren't learned yet", () => {
    expect(engine.writeWord("can", { maxLesson: 2 }).source).not.toBe("briefForm");
    expect(engine.writeWord("can", { maxLesson: 3 }).source).toBe("briefForm");
  });
  it("only uses the second s once it is taught", () => {
    expect(engine.writeWord("spare", { maxLesson: 1 }).formMetaform).toBe("s1-p-a-r");
    expect(engine.writeWord("spare").formMetaform).toBe("s2-p-a-r");
  });
  it("flags rules from later lessons", () => {
    expect(engine.writeWord("had", { maxLesson: 2 }).flags.map((f) => f.id)).toContain("a-other-sounds");
    expect(engine.writeWord("cases", { maxLesson: 4 }).flags.map((f) => f.id)).toContain("ses");
    expect(engine.writeWord("cases", { maxLesson: 5 }).flags).toEqual([]);
  });
  it("does not phrase 'to' before Lesson 5", () => {
    expect(engine.writeText("to be", { maxLesson: 4 }).length).toBe(2);
  });
});

describe("metadata and layout", () => {
  it("every element points back to a sound unit, rule and lesson", () => {
    const w = engine.writeWord("safe");
    expect(w.elements).toHaveLength(3);
    for (const e of w.elements) {
      expect(w.units[e.unit]).toBeDefined();
      expect(RULES[e.rule]).toBeDefined();
      expect(e.lesson).toBeGreaterThanOrEqual(1);
    }
    expect(w.units.map((u) => u.letters)).toEqual([[0, 1], [1, 2], [2, 4]]);
  });
  it("produces finite geometry for every reference word", () => {
    for (const grp of REFERENCE_GROUPS)
      for (const { word } of grp.words) {
        const w = engine.writeWord(word);
        for (const e of w.elements) for (const p of e.points) expect(Number.isFinite(p.x) && Number.isFinite(p.y), word).toBe(true);
        expect(w.bbox.maxX - w.bbox.minX, word).toBeLessThan(4);
      }
  });
  it("places the h dot above the vowel", () => {
    const w = engine.writeWord("hay");
    const dot = w.elements.find((e) => e.form === "h")!;
    const circle = w.elements.find((e) => e.form === "a")!;
    expect(dot.points[0].y).toBeGreaterThan(Math.max(...circle.points.map((p) => p.y)));
  });
  it("writes circles outside the angle between straight strokes", () => {
    // meet: m (right) then t (up-right) → circle below the line
    const w = engine.writeWord("meet");
    const c = w.elements.find((e) => e.form === "e")!;
    expect(c.center!.y).toBeLessThan(0);
    // team: t then m → circle above
    const t = engine.writeWord("team");
    const c2 = t.elements.find((e) => e.form === "e")!;
    const tEnd = t.elements[0].points[t.elements[0].points.length - 1];
    expect(c2.center!.y).toBeGreaterThan(tEnd.y);
  });
  it("handles unknown words with a guessed pronunciation", () => {
    const w = engine.writeWord("blorptastic");
    expect(w.source).toBe("fallback");
    expect(w.elements.length).toBeGreaterThan(3);
  });
});

describe("shape rules (round 2)", () => {
  const heading = (a: { x: number; y: number }, b: { x: number; y: number }) => (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  const angleBetween = (a: number, b: number) => Math.abs((((a - b) % 360) + 540) % 360 - 180);

  it("keeps a visible angle where a stroke would double back (to be, to pay)", () => {
    for (const text of ["to be", "to pay", "to buy"]) {
      const w = engine.writeText(text)[0];
      if (w.kind !== "word") throw new Error("expected word");
      const [t, b] = w.word.elements;
      const tBack = heading(t.points[t.points.length - 1], t.points[0]);
      const bStart = heading(b.points[0], b.points[3]);
      expect(angleBetween(tBack, bStart), text).toBeGreaterThanOrEqual(20);
    }
  });

  it("side o hook after an upstroke does not cross back over it (tore, store, door)", () => {
    for (const word of ["tore", "store", "door"]) {
      const w = engine.writeWord(word);
      const hook = w.elements.find((e) => e.form === "o_side")!;
      const joint = hook.points[0];
      expect(Math.min(...hook.points.map((p) => p.x)), word).toBeGreaterThan(joint.x - 0.02);
    }
  });

  it("side o hook runs smoothly into l (coal, mole, goal)", () => {
    for (const word of ["coal", "mole", "goal"]) {
      const w = engine.writeWord(word);
      const i = w.elements.findIndex((e) => e.form === "o_side");
      const hook = w.elements[i];
      const l = w.elements[i + 1];
      const out = heading(hook.points[hook.points.length - 2], hook.points[hook.points.length - 1]);
      const inn = heading(l.points[0], l.points[1]);
      expect(angleBetween(out, inn), word).toBeLessThan(12);
    }
  });

  it("'with' has its own th, different from 'the'", () => {
    expect(engine.writeWord("with").formMetaform).toBe("th_with");
    expect(engine.writeWord("the").formMetaform).toBe("th1");
  });

  it("long i has a dent pointing into the circle", () => {
    const w = engine.writeWord("my");
    const i = w.elements.find((e) => e.form === "i")!;
    const c = i.center!;
    const dists = i.points.map((p) => Math.hypot(p.x - c.x, p.y - c.y));
    const r = 0.12;
    expect(Math.min(...dists.slice(2))).toBeLessThan(r * 0.6);
  });

  it("circles between straight strokes sit on the joint (man, made)", () => {
    for (const word of ["man", "made", "name"]) {
      const w = engine.writeWord(word);
      const [first, circle, last] = w.elements;
      // the strokes meet the circle at an angle, so its start and end are apart
      const a = circle.points[0];
      const b = circle.points[circle.points.length - 1];
      expect(Math.hypot(a.x - b.x, a.y - b.y), word).toBeGreaterThan(0.08);
      expect(first.points.at(-1)).toEqual(a);
      expect(last.points[0]).toEqual(b);
    }
  });

  it("s after an upstroke turns away from it (to say)", () => {
    const w = engine.writeText("to say")[0];
    expect(w.kind === "word" && w.word.formMetaform).toBe("t-s2-a");
  });
});
