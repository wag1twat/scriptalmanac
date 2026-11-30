export class ArticleRoutesService {
  readonly catalog = '/api/articles'
  clauses(query: string) {
    return this.catalog + '/clauses?' + new URLSearchParams({ q: query })
  }
  bySlug(slug: string) {
    return this.catalog + '/' + encodeURIComponent(slug)
  }
}
