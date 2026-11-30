import type { Article, ArticleSummary } from '@scriptalmanac/contracts'

export class RequestError extends Error {
  constructor(readonly status: number) {
    super(String(status))
  }
}
async function get<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch('/api/articles' + path, { signal })
  if (!response.ok) throw new RequestError(response.status)
  return response.json()
}
export class ArticlesRepository {
  list(signal: AbortSignal) {
    return get<ArticleSummary[]>('', signal)
  }
  article(slug: string, signal: AbortSignal) {
    return get<Article>('/' + encodeURIComponent(slug), signal)
  }
}
