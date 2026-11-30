import { Container } from 'inversify'
import { articlesModule } from '@infrastructure/repositories/articles/module'
import { HttpService } from '@infrastructure/services/http'

export const container = new Container()
container.bind(HttpService).toSelf().inSingletonScope()
container.loadSync(articlesModule)
