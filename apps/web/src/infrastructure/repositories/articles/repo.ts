import type { HttpService } from '@infrastructure/services/http'
import { articleSchema, catalogSchema } from './contract-service'
import type { ArticleRoutesService } from './routes-service'
export class ArticlesRepository {
  constructor(
    private readonly http: HttpService,
    private readonly routes: ArticleRoutesService,
  ) {}
  list(signal: AbortSignal) {
    return this.http.get(this.routes.catalog, catalogSchema, signal)
  }
  article(slug: string, signal: AbortSignal) {
    return this.http.get(this.routes.bySlug(slug), articleSchema, signal)
  }
}
