import { inject, injectable } from 'inversify'

import { HttpService } from '@infrastructure/services/http'

import { AbstractArticlesRepo } from './abstracts/abstract.repo'
import { articleSchema, catalogSchema, clauseMatchesSchema } from './contract-service'
import { ArticleRoutesService } from './routes-service'
@injectable()
export class ArticlesRepository extends AbstractArticlesRepo {
  constructor(
    @inject(HttpService) private readonly http: HttpService,
    @inject(ArticleRoutesService) private readonly routes: ArticleRoutesService,
  ) {
    super()
  }
  list(signal: AbortSignal) {
    return this.http.get(this.routes.catalog, catalogSchema, signal)
  }
  searchClauses(query: string, signal: AbortSignal) {
    return this.http.get(this.routes.clauses(query), clauseMatchesSchema, signal)
  }
  article(slug: string, signal: AbortSignal) {
    return this.http.get(this.routes.bySlug(slug), articleSchema, signal)
  }
}
