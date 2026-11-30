import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCatalog } from '@infrastructure/repositories/articles/composables'
import { shortTitle } from '@shared/catalog'
import { catalogQuerySchema } from './catalogQuerySchema'

export function useCatalogFilters() {
  const route = useRoute()
  const router = useRouter()
  const catalog = useCatalog()
  const params = computed(() => catalogQuerySchema.parse(route.query))
  const group = computed(() => params.value.group)
  const query = computed(() => params.value.q)
  const groups = computed(() => {
    const byName = new Map<string, string>()
    for (const item of catalog.data.value ?? []) {
      if (!byName.has(item.group)) byName.set(item.group, item.slug)
    }
    return [...byName].map(([name, slug]) => ({ name, slug }))
  })
  const filtered = computed(() =>
    (catalog.data.value ?? []).filter(
      (item) =>
        (!group.value || item.group === group.value) &&
        [item.title, shortTitle(item.title), item.summary, item.group]
          .join(' ')
          .toLowerCase()
          .includes(query.value.trim().toLowerCase()),
    ),
  )
  function filter(key: 'group' | 'q', value: string) {
    return router.replace({ query: { ...route.query, [key]: value || undefined } })
  }
  return { ...catalog, group, query, groups, filtered, filter }
}
