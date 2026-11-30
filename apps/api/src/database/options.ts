import type { DataSourceOptions } from 'typeorm'
import { ArticleEntity } from '../articles/article.entity'
import { BaselineArticles1796000000000 } from './migrations/1796000000000-baseline-articles'

export function databaseOptions(): DataSourceOptions {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('Укажите DATABASE_URL в .env')
  return {
    type: 'postgres',
    url,
    connectTimeoutMS: 5000,
    entities: [ArticleEntity],
    migrations: [BaselineArticles1796000000000],
    synchronize: false,
  }
}
