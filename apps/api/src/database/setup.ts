import { createPool } from './pool'
import { articles } from '../articles/content'

async function setup() {
  const pool = createPool()
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    await client.query('SELECT pg_advisory_xact_lock(428501)')
    await client.query(`CREATE TABLE IF NOT EXISTS articles (
      slug text PRIMARY KEY,
      position integer NOT NULL,
      body jsonb NOT NULL
    )`)
    for (const [position, article] of articles.entries()) {
      await client.query(
        `INSERT INTO articles (slug, position, body) VALUES ($1, $2, $3)
         ON CONFLICT (slug) DO UPDATE SET position = EXCLUDED.position, body = EXCLUDED.body`,
        [article.slug, position, article],
      )
    }
    await client.query('COMMIT')
    console.log(`Статей загружено: ${articles.length}`)
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
    await pool.end()
  }
}
setup().catch((error: Error) => {
  console.error(error.message)
  process.exitCode = 1
})
