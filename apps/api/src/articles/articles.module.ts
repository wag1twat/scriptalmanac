import { Controller, Get, Injectable, Module, NotFoundException, Param } from '@nestjs/common'
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import type { Article, ArticleSummary } from '@scriptalmanac/contracts'
import { ArticleEntity } from './article.entity'

@Injectable()
export class ArticlesRepository {
  constructor(@InjectRepository(ArticleEntity) private readonly articles: Repository<ArticleEntity>) {}

  list(): Promise<ArticleSummary[]> {
    return this.articles
      .createQueryBuilder('article')
      .select('article.slug', 'slug')
      .addSelect("article.body->>'title'", 'title')
      .addSelect("article.body->>'group'", 'group')
      .addSelect("article.body->>'summary'", 'summary')
      .addSelect("article.body->>'clause'", 'clause')
      .orderBy('article.position', 'ASC')
      .addOrderBy('article.slug', 'ASC')
      .getRawMany<ArticleSummary>()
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
