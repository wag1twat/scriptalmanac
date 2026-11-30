import 'reflect-metadata'
import { createApp, createSSRApp } from 'vue'
import { VueQueryPlugin, QueryClient, hydrate } from '@tanstack/vue-query'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/400.css'
import './assets/styles/base.css'
import App from './App.vue'
import { makeRouter } from '@process/router'
import { initTranslation } from '@process/i18next/useTranslation'

async function start() {
  await initTranslation()
  const router = makeRouter()
  const client = new QueryClient()
  const state = document.getElementById('initial-data')?.textContent
  if (state) hydrate(client, JSON.parse(state))
  const app = state ? createSSRApp(App) : createApp(App)
  app.use(router).use(VueQueryPlugin, { queryClient: client })
  await router.isReady()
  app.mount('#app')
}
void start()
