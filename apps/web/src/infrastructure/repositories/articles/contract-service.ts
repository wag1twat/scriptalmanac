import type { Article, ArticleSummary } from '@scriptalmanac/contracts'
import { z } from 'zod'

const summary = z.object({
  headings: z
    .array(z.object({ clause: z.string(), title: z.string() }))
    .nullish()
    .transform((value) => value ?? undefined),
  kind: z.enum(['method', 'chapter']).optional(),
  slug: z.string(),
  title: z.string(),
  group: z.string(),
  summary: z.string(),
  clause: z.string(),
}) satisfies z.ZodType<ArticleSummary>
const specNote = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
  reference: z.object({ label: z.string().min(1), url: z.url({ protocol: /^https$/ }) }).optional(),
})

export const clauseMatchesSchema = z.array(z.object({ slug: z.string(), clause: z.string(), title: z.string() }))
export const catalogSchema = z.array(summary)
export const articleSchema = summary.extend({
  sections: z
    .array(
      z.object({
        clause: z.string(),
        title: z.string(),
        text: z.string(),
        url: z.url({ protocol: /^https$/ }),
        entries: z.array(
          z.object({
            clause: z.string(),
            title: z.string(),
            text: z.string().optional(),
            url: z.url({ protocol: /^https$/ }),
          }),
        ),
      }),
    )
    .optional(),
  source: z.url({ protocol: /^https$/ }),
  syntax: z.string(),
  details: z.string(),
  specNotes: z.array(specNote).optional(),
  specNote: z.string().min(1).optional(),
  examples: z.array(z.object({ title: z.string(), code: z.string(), output: z.string() })),
}) satisfies z.ZodType<Article>
