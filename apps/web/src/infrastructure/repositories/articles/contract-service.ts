import type { Article, ArticleSummary } from '@scriptalmanac/contracts'
import { z } from 'zod'

const summary = z.object({
  slug: z.string(),
  title: z.string(),
  group: z.string(),
  summary: z.string(),
  clause: z.string(),
}) satisfies z.ZodType<ArticleSummary>
export const catalogSchema = z.array(summary)
export const articleSchema = summary.extend({
  source: z.url({ protocol: /^https$/ }),
  syntax: z.string(),
  details: z.string(),
  specNote: z.string().min(1).optional(),
  examples: z.array(z.object({ title: z.string(), code: z.string(), output: z.string() })),
}) satisfies z.ZodType<Article>
