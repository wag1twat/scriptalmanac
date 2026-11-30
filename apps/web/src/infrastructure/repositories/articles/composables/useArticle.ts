import { useQuery } from '@tanstack/vue-query'
import type { Ref } from 'vue'
import { getArticles } from '../hook'
import { RequestError } from '../repository'

export const useArticle = (slug: Ref<string>) =>
  useQuery({
    queryKey: ['article', slug],
    queryFn: ({ signal }) => getArticles().article(slug.value, signal),
    retry: (count, error) => !(error instanceof RequestError && error.status === 404) && count < 1,
  })
export const isMissing = (error: unknown) => error instanceof RequestError && error.status === 404
