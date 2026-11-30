import { computed, type Ref } from 'vue'

import { useHandledQuery } from '@infrastructure/composables'
import { HttpError } from '@infrastructure/services/http'

import { getArticlesRepo } from '../hook'
export const articleKey = (slug: string) => ['articles', 'detail', slug] as const
export function useArticle(slug: Ref<string>) {
  const query = useHandledQuery({
    queryKey: computed(() => articleKey(slug.value)),
    enabled: computed(() => Boolean(slug.value)),
    queryFn: ({ signal }) => getArticlesRepo().article(slug.value, signal),
  })
  const missing = computed(() => query.error.value instanceof HttpError && query.error.value.status === 404)
  return { ...query, missing }
}
