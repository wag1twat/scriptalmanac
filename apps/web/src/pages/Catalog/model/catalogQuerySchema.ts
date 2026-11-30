import { z } from 'zod'
export const catalogQuerySchema = z.object({
  group: z.string().catch(''),
  q: z.string().catch(''),
})
