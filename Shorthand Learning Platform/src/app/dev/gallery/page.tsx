import type { Metadata } from "next";
import { OutlineSvg } from "@/components/OutlineSvg";
import { REFERENCE_GROUPS, SPEC_EXAMPLES, TO_PHRASES } from "@/engine/data/referenceWords";
import { BRIEF_FORMS, PHRASES, STROKES } from "@/engine";
import { nodeEngine } from "@/engine/testing/node";
import type { WordResult } from "@/engine/types";

export const metadata: Metadata = { title: "Outline gallery (dev)" };

const SCALE = 64;

function Cell({ word, expected, id }: { word: WordResult; expected?: string; id: string }) {
  const bad = expected !== undefined && expected !== word.metaform;
  return (
    <figure
      data-testid={`cell-${id}`}
      className={`flex flex-col items-center justify-between rounded border px-2 pb-1 pt-2 ${bad ? "border-red-500" : "border-border"}`}
    >
      <div className="flex min-h-[72px] items-center">
        <OutlineSvg word={word} scale={SCALE} mode="fit" />
      </div>
      <figcaption className="mt-1 text-center text-xs leading-tight">
        <div className="font-medium">{word.text}</div>
        <div className="font-mono text-ink-soft">{word.formMetaform}</div>
        {bad && <div className="font-mono text-red-600">want {expected}</div>}
      </figcaption>
    </figure>
  );
}

function Grid({ children, testId }: { children: React.ReactNode; testId: string }) {
  return (
    <div data-testid={testId} className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2 bg-paper p-2">
      {children}
    </div>
  );
}

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ w?: string }> }) {
  const e = nodeEngine;
  const { w } = await searchParams;
  const custom = (w ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  if (custom.length) {
    // ?w=fine,man,made — render just these words/phrases, larger, for close comparison
    return (
      <div className="p-4">
        <div data-testid="grid-custom" className="flex flex-wrap gap-2 bg-paper p-2">
          {custom.map((t) => {
            const it = e.writeText(t)[0];
            return it && it.kind === "word" ? (
              <figure key={t} className="flex flex-col items-center rounded border border-border p-2">
                <OutlineSvg word={it.word} scale={140} mode="fit" />
                <figcaption className="text-xs">
                  {it.word.text} <span className="font-mono text-ink-soft">{it.word.formMetaform}</span>
                </figcaption>
              </figure>
            ) : null;
          })}
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-semibold">Outline gallery</h1>
      <p className="mt-1 text-sm text-ink-soft">
        Every reference word for Lessons 1–5, the spec&apos;s examples, brief forms and phrases. Cells with a red border
        don&apos;t match the expected metaform. Used for visual review and Playwright screenshots.
      </p>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Strokes</h2>
        <Grid testId="grid-strokes">
          {Object.values(STROKES).map((f) => (
            <Cell key={f.id} id={`stroke-${f.id}`} word={e.writeMetaform(f.id, `${f.id} (L${f.lesson > 5 ? "6+" : f.lesson})`)} />
          ))}
        </Grid>
      </section>

      {REFERENCE_GROUPS.map((grp) => (
        <section key={`${grp.lesson}-${grp.page}`} className="mt-6">
          <h2 className="text-lg font-semibold">
            Lesson {grp.lesson} · manual p. {grp.page} · {grp.title}
          </h2>
          <Grid testId={`grid-l${grp.lesson}-p${grp.page}`}>
            {grp.words.map(({ word, expected }) => (
              <Cell key={word} id={word} word={e.writeWord(word)} expected={expected} />
            ))}
          </Grid>
        </section>
      ))}

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Brief forms (Lessons 3–4)</h2>
        <Grid testId="grid-brief">
          {BRIEF_FORMS.map((b) => (
            <Cell key={b.id} id={`bf-${b.id}`} word={{ ...e.writeWord(b.words[0]), text: `${b.words.join(", ")} (L${b.lesson})` }} />
          ))}
        </Grid>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Phrases</h2>
        <Grid testId="grid-phrases">
          {PHRASES.map((p) => {
            const it = e.writeText(p.words.join(" "))[0];
            return it.kind === "word" ? <Cell key={p.id} id={`ph-${p.id}`} word={it.word} expected={undefined} /> : null;
          })}
          {TO_PHRASES.map((p) => {
            const it = e.writeText(p.text)[0];
            return it.kind === "word" ? <Cell key={p.text} id={`ph-${p.text}`} word={it.word} expected={p.expected} /> : null;
          })}
        </Grid>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">SPEC §5 examples</h2>
        <Grid testId="grid-spec">
          {SPEC_EXAMPLES.map(({ word, expected }) => (
            <Cell key={word} id={`spec-${word}`} word={e.writeWord(word)} expected={expected} />
          ))}
        </Grid>
      </section>
    </div>
  );
}
