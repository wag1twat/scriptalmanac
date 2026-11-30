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
  const query = computed(() => params.value.q)
  const methods = computed(() => (catalog.data.value ?? []).filter((item) => item.kind !== 'chapter'))
  const groups = computed(() => [...new Set(methods.value.map((item) => item.group))])
  const filtered = computed(() =>
    methods.value.filter((item) =>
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
  function search(value: string) {
    return router.replace({
      path: route.path,
      hash: route.hash,
      query: { ...route.query, group: undefined, q: value || undefined },
    })
  }
  return { ...catalog, query, sections, search }
}
