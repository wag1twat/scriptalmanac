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
  const groups = computed(() => [...new Set(catalog.data.value?.map((item) => item.group))])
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
  const sections = computed(() =>
    groups.value
      .map((name) => ({ name, items: filtered.value.filter((item) => item.group === name) }))
      .filter(({ items }) => items.length),
  )
  function reset() {
    const params = { ...route.query }
    delete params.q
    delete params.group
    return router.replace({ query: params })
  }
  function filter(key: 'group' | 'q', value: string) {
    return router.replace({ query: { ...route.query, [key]: value || undefined } })
  }
  return { ...catalog, group, query, groups, sections, filter, reset }
}
