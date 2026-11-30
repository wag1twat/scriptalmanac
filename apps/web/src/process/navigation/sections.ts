import { LanguageTree } from '@features/Widgets/LanguageTree'
import { MethodCatalog } from '@features/Widgets/MethodCatalog'
import type { RouteLocationNormalizedLoaded } from 'vue-router'

export const navigationSections = [
  {
    label: 'language',
    icon: 'pi-book',
    content: LanguageTree,
    openOn: (route: RouteLocationNormalizedLoaded, kind?: string) =>
      route.name === 'language' || (route.name === 'article' && kind === 'chapter') || Boolean(route.query.language),
  },
  { label: 'environments', icon: 'pi-desktop', to: { name: 'environments' } },
  {
    label: 'methods',
    icon: 'pi-code',
    content: MethodCatalog,
    openOn: (route: RouteLocationNormalizedLoaded, kind?: string) =>
      (route.name === 'article' && kind !== 'chapter') || Boolean(route.query.q),
  },
] as const
