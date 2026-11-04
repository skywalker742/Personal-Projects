import { z } from "zod";

/**
 * Zod schema for lesson files in /content/lessons/NN-slug.json (SPEC §7).
 * Every lesson file is validated against this schema; a bad file fails the
 * build/test run with a readable message.
 */

const explainSection = z.object({
  type: z.literal("explain"),
  markdown: z.string().min(1),
});

const strokeDemoSection = z.object({
  type: z.literal("strokeDemo"),
  strokes: z.array(z.string().min(1)).min(1),
});

const wordGallerySection = z.object({
  type: z.literal("wordGallery"),
  words: z.array(z.string().min(1)).min(1),
});

const compareSection = z.object({
  type: z.literal("compare"),
  pairs: z.array(z.tuple([z.string().min(1), z.string().min(1)])).min(1),
});

const quizSection = z.object({
  type: z.literal("quiz"),
  kind: z.enum(["read", "write"]),
  words: z.array(z.string().min(1)).min(1),
});

const dictationSection = z.object({
  type: z.literal("dictation"),
  sentences: z.array(z.string().min(1)).min(1),
});

const briefFormsSection = z.object({
  type: z.literal("briefForms"),
  words: z.array(z.string().min(1)).min(1),
});

export const lessonSectionSchema = z.discriminatedUnion("type", [
  explainSection,
  strokeDemoSection,
  wordGallerySection,
  compareSection,
  quizSection,
  dictationSection,
  briefFormsSection,
]);

export const lessonSchema = z.object({
  id: z.string().regex(/^lesson-\d{2}$/, 'id must look like "lesson-01"'),
  order: z.number().int().positive(),
  title: z.string().min(1),
  introduces: z.object({
    strokes: z.array(z.string()),
    rules: z.array(z.string()),
    briefForms: z.array(z.string()),
    phrases: z.array(z.string()),
  }),
  sections: z.array(lessonSectionSchema).min(1),
});

export type Lesson = z.infer<typeof lessonSchema>;
export type LessonSection = z.infer<typeof lessonSectionSchema>;

/** Parse a lesson, throwing an error that names the file and the bad field. */
export function parseLesson(data: unknown, fileName = "<lesson>"): Lesson {
  const result = lessonSchema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid lesson file ${fileName}:\n${issues}`);
  }
  return result.data;
}
