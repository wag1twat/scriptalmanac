// Генерируется командой pnpm --filter web i18n:types.
export interface Namespaces {
  features_widgets_language_tree: typeof import('../../features/Widgets/LanguageTree/locales/ru.json')
  features_widgets_method_catalog: typeof import('../../features/Widgets/MethodCatalog/locales/ru.json')
  pages_article: typeof import('../../pages/Article/locales/ru.json')
  pages_catalog: typeof import('../../pages/Catalog/locales/ru.json')
  pages_environments: typeof import('../../pages/Environments/locales/ru.json')
  pages_language: typeof import('../../pages/Language/locales/ru.json')
  pages_missing: typeof import('../../pages/Missing/locales/ru.json')
  shared_locales_shell: typeof import('../../shared/locales/shell/locales/ru.json')
}
