import { computed, type Ref } from 'vue'

import { useHandledQuery } from '@infrastructure/composables'

import { getArticlesRepo } from '../hook'

export function useClauseSearch(term: Ref<string>) {
  return useHandledQuery({
    queryKey: computed(() => ['articles', 'clauses', term.value] as const),
    enabled: computed(() => Boolean(term.value)),
    queryFn: ({ signal }) => getArticlesRepo().searchClauses(term.value, signal),
    staleTime: 60000,
  })
}
