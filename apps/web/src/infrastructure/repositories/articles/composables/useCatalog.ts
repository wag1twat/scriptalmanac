import { useQuery } from '@tanstack/vue-query'
import { getArticles } from '../hook'

export const useCatalog = () =>
  useQuery({
    queryKey: ['articles'],
    queryFn: ({ signal }) => getArticles().list(signal),
    staleTime: 60000,
    retry: 1,
  })
