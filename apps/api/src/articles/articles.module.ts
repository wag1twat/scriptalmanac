import { Controller, Get, Injectable, Module, NotFoundException, Param, Query } from '@nestjs/common'
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import type { Article, ArticleSummary, ClauseMatch } from '@scriptalmanac/contracts'
import { ArticleEntity } from './article.entity'

@Injectable()
export class ArticlesRepository {
  constructor(@InjectRepository(ArticleEntity) private readonly articles: Repository<ArticleEntity>) {}

  list(): Promise<ArticleSummary[]> {
    return this.articles
      .createQueryBuilder('article')
      .select('article.slug', 'slug')
      .addSelect("COALESCE(article.body->>'kind', 'method')", 'kind')
      .addSelect(`(SELECT jsonb_agg(jsonb_build_object('clause', section->>'clause', 'title', section->>'title') ORDER BY position)
                   FROM jsonb_array_elements(article.body->'sections') WITH ORDINALITY AS s(section, position))`, 'headings')
      .addSelect("article.body->>'title'", 'title')
      .addSelect("article.body->>'group'", 'group')
      .addSelect("article.body->>'summary'", 'summary')
      .addSelect("article.body->>'clause'", 'clause')
      .orderBy('article.position', 'ASC')
      .addOrderBy('article.slug', 'ASC')
      .getRawMany<ArticleSummary>()
  }

  async searchClauses(query: string): Promise<ClauseMatch[]> {
    const term = query.trim().slice(0, 160)
    if (!term) return []
    return this.articles.query(
      `SELECT a.slug, item->>'clause' AS clause, item->>'title' AS title
       FROM articles a
       CROSS JOIN LATERAL jsonb_array_elements(a.body->'sections') AS s
       CROSS JOIN LATERAL jsonb_array_elements(jsonb_build_array(s - 'entries') || (s->'entries')) AS item
       WHERE strpos(lower(item->>'title'), lower($1)) > 0 OR item->>'clause' = $1
       ORDER BY (item->>'clause' = $1) DESC, (lower(split_part(item->>'title', ' (', 1)) = lower($1)) DESC,
                a.position, length(item->>'title'), item->>'clause'
       LIMIT 60`,
      [term],
    )
  }

  async find(slug: string): Promise<Article> {
    const row = await this.articles.findOne({ where: { slug }, select: { body: true } })
    if (!row) throw new NotFoundException()
    return row.body
  }
}

@Controller('api/articles')
class ArticlesController {
  constructor(private readonly articles: ArticlesRepository) {}
  @Get()
  list() {
    return this.articles.list()
  }
  @Get('clauses')
  searchClauses(@Query('q') query?: string) {
    return this.articles.searchClauses(typeof query === 'string' ? query : '')
  }
  @Get(':slug')
  find(@Param('slug') slug: string) {
    return this.articles.find(slug)
  }
}

@Module({
  imports: [TypeOrmModule.forFeature([ArticleEntity])],
  controllers: [ArticlesController],
  providers: [ArticlesRepository],
  exports: [ArticlesRepository],
})
export class ArticlesModule {}
