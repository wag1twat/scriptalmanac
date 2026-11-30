import 'reflect-metadata'
import { DataSource, MigrationExecutor } from 'typeorm'
import { ArticleEntity } from '../articles/article.entity'
import { articles } from '../articles/content'
import { databaseOptions } from './options'

async function setup() {
  const source = await new DataSource(databaseOptions()).initialize()
  try {
    await source.transaction(async (manager) => {
      // Этот же ключ использовали предыдущие версии db:setup.
      await manager.query('SELECT pg_advisory_xact_lock(428501)')
      await new MigrationExecutor(source, manager.queryRunner).executePendingMigrations()
      const rows = articles.map((body, position) => ({ slug: body.slug, position, body }))
      await manager.getRepository(ArticleEntity).upsert(rows, {
        conflictPaths: ['slug'],
        skipUpdateIfNoValuesChanged: true,
      })
    })
    console.log(`Статей загружено: ${articles.length}`)
  } finally {
    await source.destroy()
  }
}
setup().catch((error: Error) => {
  console.error(error.message)
  process.exitCode = 1
})
