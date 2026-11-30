import { ArticlesRepository } from './repository'
import { container } from './module'
export const getArticles = () => container.get(ArticlesRepository)
