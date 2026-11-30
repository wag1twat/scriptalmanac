import type { Article, ArticleSummary } from '@scriptalmanac/contracts'

export abstract class AbstractArticlesRepo {
  abstract list(signal: AbortSignal): Promise<ArticleSummary[]>
  abstract article(slug: string, signal: AbortSignal): Promise<Article>
}
