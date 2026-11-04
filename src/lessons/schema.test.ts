import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { parseLesson } from "./schema";

const dir = path.join(process.cwd(), "content", "lessons");

describe("lesson schema", () => {
  it("accepts a minimal lesson", () => {
    expect(() =>
      parseLesson({
        id: "lesson-01",
        order: 1,
        title: "Test",
        introduces: { strokes: [], rules: [], briefForms: [], phrases: [] },
        sections: [{ type: "explain", markdown: "Hello" }],
      }),
    ).not.toThrow();
  });

  it("rejects a bad lesson with a clear message", () => {
    expect(() => parseLesson({ id: "x" }, "bad.json")).toThrow(/Invalid lesson file bad.json/);
  });

  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")) : [];
  for (const f of files) {
    it(`validates ${f}`, () => {
      const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      expect(() => parseLesson(data, f)).not.toThrow();
    });
  }
});
