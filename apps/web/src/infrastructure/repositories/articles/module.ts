import { ContainerModule } from 'inversify'
import { HttpService } from '@infrastructure/services/http'
import { ArticlesRepository } from './repo'
import { ArticleRoutesService } from './routes-service'

export const articlesModule = new ContainerModule(({ bind }) => {
  bind(ArticleRoutesService).toSelf().inSingletonScope()
  bind(ArticlesRepository)
    .toDynamicValue((context) => new ArticlesRepository(context.get(HttpService), context.get(ArticleRoutesService)))
    .inSingletonScope()
})
