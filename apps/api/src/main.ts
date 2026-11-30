import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import { join } from 'node:path'
import { ServerModule } from './server.module'

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(ServerModule)
  if (process.env.WEB_DIST)
    app.useStaticAssets(join(process.env.WEB_DIST, 'assets'), { prefix: '/assets/', immutable: true, maxAge: '1y' })
  app.enableShutdownHooks()
  await app.listen(Number(process.env.API_PORT ?? 4310), process.env.API_HOST ?? '127.0.0.1')
}
void bootstrap()
