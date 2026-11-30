import { Container } from 'inversify'

import { HttpService } from '@infrastructure/services/http'

export const container = new Container()
container.bind(HttpService).toSelf().inSingletonScope()
