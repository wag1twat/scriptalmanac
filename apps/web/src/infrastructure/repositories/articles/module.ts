import { Container } from 'inversify'
import { ArticlesRepository } from './repository'
export const container = new Container()
container.bind(ArticlesRepository).toSelf().inSingletonScope()
