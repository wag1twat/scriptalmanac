# Script Almanac

Русскоязычный справочник JavaScript по [спецификации ECMAScript 2025](https://tc39.es/ecma262/2025/). Для каждого метода есть ссылка на пункт стандарта, пример кода и проверяемый результат. В каталоге доступны поиск и фильтрация по разделам.

## Быстрый старт

Потребуются Node.js 24, npm и Docker Compose v2.

```sh
npm ci
cp .env.example .env
npm run db:up
npm run db:setup
npm run dev
```

Откройте [локальный справочник](http://localhost:5173). Если PostgreSQL уже запущен, укажите его адрес в `DATABASE_URL` и пропустите `npm run db:up`.

## Разработка

В Nx-монорепозитории находятся Vue-приложение с серверным рендерингом (`apps/web`), NestJS API с TypeORM и PostgreSQL (`apps/api`) и общие TypeScript-контракты (`packages/contracts`).

Чтобы добавить статью, внесите её в [каталог](apps/api/src/articles/content.ts), укажите пункт стандарта и ожидаемый вывод примера. Затем выполните `npm run db:setup`, чтобы применить миграции TypeORM и обновить статьи по slug.

- `npm run check` проверяет типы, ограничения импортов и результаты примеров.
- `npm run build` собирает клиент и сервер.
- [Правила архитектуры](AGENTS.md) описывают слои и доступ к данным.

[GitHub Actions](.github/workflows/delivery.yml) проверяет релизную сборку с PostgreSQL. После успешной проверки основной ветки публикуется контейнерный образ для Linux ARM64.
