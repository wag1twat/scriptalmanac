import { Controller, Get, Injectable, Module, NotFoundException, OnApplicationShutdown, Param } from '@nestjs/common'
import type { Article, ArticleSummary } from '@scriptalmanac/contracts'
import { createPool } from '../database/pool'

@Injectable()
export class ArticlesRepository implements OnApplicationShutdown {
  private readonly pool = createPool()

  async list(): Promise<ArticleSummary[]> {
    const { rows } = await this.pool.query<ArticleSummary>(
      `SELECT slug, body->>'title' AS title, body->>'group' AS "group",
              body->>'summary' AS summary, body->>'clause' AS clause
       FROM articles ORDER BY position, slug`,
    )
    return rows
  }

  async find(slug: string): Promise<Article> {
    const { rows } = await this.pool.query<{ body: Article }>('SELECT body FROM articles WHERE slug = $1', [slug])
    if (!rows.length) throw new NotFoundException()
    return rows[0].body
  }

  async onApplicationShutdown() {
    await this.pool.end()
  }
}

@Controller('api/articles')
class ArticlesController {
  constructor(private readonly articles: ArticlesRepository) {}
  @Get()
  list() {
    return this.articles.list()
  }
  @Get(':slug')
  find(@Param('slug') slug: string) {
    return this.articles.find(slug)
  }
}

@Module({ controllers: [ArticlesController], providers: [ArticlesRepository], exports: [ArticlesRepository] })
export class ArticlesModule {}
