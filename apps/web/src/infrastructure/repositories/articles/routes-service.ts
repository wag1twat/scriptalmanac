export class ArticleRoutesService {
  readonly catalog = '/api/articles'
  bySlug(slug: string) {
    return this.catalog + '/' + encodeURIComponent(slug)
  }
}
