import axios from 'axios'
import type { ZodType } from 'zod'

export class HttpError extends Error {
  constructor(readonly status: number) {
    super('HTTP ' + status)
  }
}
export class HttpService {
  async get<T>(path: string, schema: ZodType<T>, signal: AbortSignal): Promise<T> {
    const response = await axios.get<unknown>(path, { signal, validateStatus: () => true })
    if (response.status < 200 || response.status >= 300) throw new HttpError(response.status)
    return schema.parse(response.data)
  }
}
