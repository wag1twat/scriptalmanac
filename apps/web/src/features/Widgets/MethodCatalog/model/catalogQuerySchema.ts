import { z } from 'zod'
export const catalogQuerySchema = z.object({
  q: z.string().catch(''),
})
