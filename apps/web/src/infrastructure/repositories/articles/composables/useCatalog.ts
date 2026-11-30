import { useHandledQuery } from '@infrastructure/composables'

import { getArticlesRepo } from '../hook'

export const catalogKey = ['articles', 'catalog'] as const
export const useCatalog = () =>
  useHandledQuery({
    queryKey: catalogKey,
    queryFn: ({ signal }) => getArticlesRepo().list(signal),
    staleTime: 60000,
  })
