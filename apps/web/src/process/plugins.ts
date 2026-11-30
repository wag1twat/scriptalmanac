import I18NextVue from 'i18next-vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import { createTranslation } from './i18next/useTranslation'
import { primeVueTheme } from './primeVueTheme'
import type { App } from 'vue'

export async function installPlugins(app: App) {
  app
    .use(createPinia())
    .use(PrimeVue, { theme: primeVueTheme })
    .use(I18NextVue, { i18next: await createTranslation() })
}
