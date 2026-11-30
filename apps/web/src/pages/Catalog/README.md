# Каталог методов

Маршрут `/` отображает карточки из [репозитория статей](../../infrastructure/repositories/articles/README.md). Запрос `q` и раздел `group` принадлежат URL. [Схема](model/catalogQuerySchema.ts) определяет обработку пустых и повторяющихся параметров. [Модель фильтров](model/useCatalogFilters.ts) обновляет URL и выбирает карточки для отображения.
