# Статьи

Страницы получают `useCatalog` и `useArticle` из `@infrastructure/repositories/articles/composables`. Обёртка `useHandledQuery` определяет повторы при ошибках. Сигнал отмены доходит до HTTP-запроса. Ключи списка и статьи также использует серверный рендерер для заполнения кеша.

[Контракт](contract-service.ts) проверяет ответы через Zod. [Репозиторий](repo.ts) использует HTTP-сервис и [пути запросов](routes-service.ts). Зависимости зарегистрированы в [модуле Inversify](module.ts). Корневой `index.ts` публикует DI-геттер.
