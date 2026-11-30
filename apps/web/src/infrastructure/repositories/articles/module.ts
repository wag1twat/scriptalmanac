import { ContainerModule } from 'inversify'

import { AbstractArticlesRepo } from './abstracts/abstract.repo'
import { ArticlesRepository } from './repo'
import { ArticleRoutesService } from './routes-service'

export const articlesModule = new ContainerModule(({ bind }) => {
  bind(ArticleRoutesService).toSelf().inSingletonScope()
  bind(AbstractArticlesRepo).to(ArticlesRepository).inSingletonScope()
})
