import { type QueryFunctionContext, useQuery } from '@tanstack/vue-query'
import type { MaybeRef } from 'vue'

import { HttpError } from '@infrastructure/services/http'

interface ReadOptions<T> {
  queryKey: MaybeRef<readonly string[]>
  queryFn: (context: QueryFunctionContext) => Promise<T>
  enabled?: MaybeRef<boolean>
  staleTime?: number
}
export function useHandledQuery<T>(options: ReadOptions<T>) {
  return useQuery<T>({
    ...options,
    retry: (count, error) => !(error instanceof HttpError && error.status === 404) && count < 1,
  })
}
