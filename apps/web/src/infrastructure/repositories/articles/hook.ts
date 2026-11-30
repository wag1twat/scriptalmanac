import { container } from '@infrastructure/main/container'

import { AbstractArticlesRepo } from './abstracts/abstract.repo'
import { articlesModule } from './module'

if (!container.isBound(AbstractArticlesRepo)) container.load(articlesModule)

export function getArticlesRepo(): AbstractArticlesRepo {
  return container.get(AbstractArticlesRepo)
}
