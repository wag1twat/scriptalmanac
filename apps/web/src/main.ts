import 'reflect-metadata'
import { VueQueryPlugin, QueryClient, hydrate } from '@tanstack/vue-query'
import { createApp, createSSRApp } from 'vue'
import { installPlugins } from '@process/plugins'
import '@fontsource-variable/inter'
import '@fontsource-variable/inter/wght-italic.css'
import '@fontsource/ibm-plex-mono/400.css'
import 'primeicons/primeicons.css'
import './assets/styles/base.css'
import { makeRouter } from '@process/router'
import App from './App.vue'

async function start() {
  const router = makeRouter()
  const client = new QueryClient()
  const state = document.getElementById('initial-data')?.textContent
  if (state) hydrate(client, JSON.parse(state))
  const app = state ? createSSRApp(App) : createApp(App)
  await installPlugins(app)
  app.use(router).use(VueQueryPlugin, { queryClient: client })
  await router.isReady()
  app.mount('#app')
}
void start()
