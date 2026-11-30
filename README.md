# Script Almanac

Русскоязычный справочник JavaScript по [спецификации ECMAScript 2025](https://tc39.es/ecma262/2025/). Для каждого метода есть ссылка на пункт стандарта, пример кода и проверяемый результат. В каталоге доступны поиск и фильтрация по разделам.

## Быстрый старт

Потребуются Node.js 24.21.0, pnpm 12.5.1 и Docker Compose v2.

```sh
nvm use
corepack enable
pnpm install --frozen-lockfile
cp .env.example .env
pnpm db:up
pnpm db:setup
pnpm dev
```

Откройте [локальный справочник](http://localhost:5173). Если PostgreSQL уже запущен, укажите его адрес в `DATABASE_URL` и пропустите `pnpm db:up`.

При повторном `pnpm dev` команда показывает адрес уже запущенного справочника. Для нового запуска освободите порт Vite (5173) и порт API (`API_PORT`, по умолчанию 4310).

## Разработка

В Nx-монорепозитории находятся Vue-приложение с серверным рендерингом (`apps/web`), NestJS API с TypeORM и PostgreSQL (`apps/api`) и общие TypeScript-контракты (`packages/contracts`).

Чтобы добавить статью, внесите её в [каталог](apps/api/src/articles/content.ts), укажите пункт стандарта, пояснение к алгоритму в specNote и ожидаемый вывод примера. Затем выполните `pnpm db:setup`, чтобы применить миграции TypeORM и обновить статьи по slug.

- `pnpm check` проверяет типы, ограничения импортов и результаты примеров.
- `pnpm build` собирает клиент и сервер.
- [Правила архитектуры](AGENTS.md) описывают слои и доступ к данным.

[GitHub Actions](.github/workflows/delivery.yml) проверяет релизную сборку с PostgreSQL. После успешной проверки основной ветки публикуется контейнерный образ для Linux ARM64.

Для предпросмотра версии и описания релиза по Conventional Commits используйте `pnpm release --dry-run`. При выпуске версии `pnpm release` создаёт тег и GitHub Release.
