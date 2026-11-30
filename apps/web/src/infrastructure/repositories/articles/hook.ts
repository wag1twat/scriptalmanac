import { container } from '@infrastructure/main/container'
import { ArticlesRepository } from './repo'
export const getArticlesRepo = () => container.get(ArticlesRepository)
