import { MethodCatalog } from '@features/Widgets/MethodCatalog'
import type { RouteLocationNormalizedLoaded } from 'vue-router'

export const navigationSections = [
  { label: 'environments', icon: 'pi-desktop', to: { name: 'environments' } },
  {
    label: 'methods',
    icon: 'pi-code',
    content: MethodCatalog,
    openOn: (route: RouteLocationNormalizedLoaded) => route.name === 'article' || Boolean(route.query.q),
  },
] as const
