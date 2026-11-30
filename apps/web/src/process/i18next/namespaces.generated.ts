// Генерируется командой pnpm --filter web i18n:types.
export interface Namespaces {
  pages_article: typeof import('../../pages/Article/locales/ru.json')
  pages_catalog: typeof import('../../pages/Catalog/locales/ru.json')
  pages_missing: typeof import('../../pages/Missing/locales/ru.json')
  shared_locales_shell: typeof import('../../shared/locales/shell/locales/ru.json')
}
