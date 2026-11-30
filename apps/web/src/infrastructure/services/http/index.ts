import type { ZodType } from 'zod'

export class HttpError extends Error {
  constructor(readonly status: number) {
    super('HTTP ' + status)
  }
}
export class HttpService {
  async get<T>(path: string, schema: ZodType<T>, signal: AbortSignal): Promise<T> {
    const response = await fetch(path, { signal })
    if (!response.ok) throw new HttpError(response.status)
    return schema.parse(await response.json())
  }
}
