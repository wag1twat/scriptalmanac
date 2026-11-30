import type { Article, ArticleSummary, ClauseMatch } from '@scriptalmanac/contracts'

export abstract class AbstractArticlesRepo {
  abstract list(signal: AbortSignal): Promise<ArticleSummary[]>
  abstract searchClauses(query: string, signal: AbortSignal): Promise<ClauseMatch[]>
  abstract article(slug: string, signal: AbortSignal): Promise<Article>
}
