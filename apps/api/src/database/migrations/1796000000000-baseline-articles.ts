import type { MigrationInterface, QueryRunner } from 'typeorm'

export class BaselineArticles1796000000000 implements MigrationInterface {
  async up(runner: QueryRunner) {
    await runner.query(`CREATE TABLE IF NOT EXISTS articles (
      slug text PRIMARY KEY,
      position integer NOT NULL,
      body jsonb NOT NULL
    )`)
  }

  async down() {
    // Таблица могла существовать до подключения TypeORM. Откат снимает только отметку базовой миграции.
  }
}
