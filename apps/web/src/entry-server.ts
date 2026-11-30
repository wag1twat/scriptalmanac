import 'reflect-metadata'
import { QueryClient, VueQueryPlugin, dehydrate } from '@tanstack/vue-query'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { articleKey, catalogKey } from '@infrastructure/repositories/articles/composables'
import { installPlugins } from '@process/plugins'
import { makeRouter } from '@process/router'
import App from './App.vue'
import type { Article, ArticleSummary } from '@scriptalmanac/contracts'

export async function render(path: string, catalog: ArticleSummary[], article?: Article) {
  const client = new QueryClient()
  client.setQueryData(catalogKey, catalog)
  if (article) client.setQueryData(articleKey(article.slug), article)
  const router = makeRouter()
  const app = createSSRApp(App).use(router).use(VueQueryPlugin, { queryClient: client })
  await installPlugins(app)
  await router.push(path)
  await router.isReady()
  const html = await renderToString(app)
  const state = JSON.stringify(dehydrate(client)).replace(/</g, '\\u003c')
  client.clear()
  return { html, state }
}
