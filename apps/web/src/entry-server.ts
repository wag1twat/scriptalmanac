import 'reflect-metadata'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { QueryClient, VueQueryPlugin, dehydrate } from '@tanstack/vue-query'
import type { Article, ArticleSummary } from '@scriptalmanac/contracts'
import { makeRouter } from '@process/router'
import { initTranslation } from '@process/i18next/useTranslation'
import { articleKey, catalogKey } from '@infrastructure/repositories/articles/composables'
import App from './App.vue'

export async function render(path: string, content: Article | ArticleSummary[]) {
  await initTranslation()
  const client = new QueryClient()
  if (Array.isArray(content)) client.setQueryData(catalogKey, content)
  else client.setQueryData(articleKey(content.slug), content)
  const router = makeRouter()
  const app = createSSRApp(App).use(router).use(VueQueryPlugin, { queryClient: client })
  await router.push(path)
  await router.isReady()
  const html = await renderToString(app)
  const state = JSON.stringify(dehydrate(client)).replace(/</g, '\\u003c')
  client.clear()
  return { html, state }
}
