import { createInstance, type i18n } from 'i18next'
import { useTranslation as useI18Next } from 'i18next-vue'
import type { Namespaces } from './namespaces.generated'

const files = import.meta.glob<{ default: Record<string, string> }>('/src/**/locales/{ru,en}.json', { eager: true })
const resources: Record<string, Record<string, Record<string, string>>> = { ru: {}, en: {} }
for (const [path, file] of Object.entries(files)) {
  const [, folder, language] = /^\/src\/(.*)\/locales\/(ru|en)\.json$/.exec(path)!
  const namespace = folder
    .replace(/([a-z\d])([A-Z])/g, '$1_$2')
    .replaceAll('/', '_')
    .toLowerCase()
  resources[language][namespace] = file.default
}
export async function createTranslation(): Promise<i18n> {
  const instance = createInstance()
  await instance.init({ lng: 'ru', fallbackLng: 'ru', resources, returnNull: false })
  return instance
}
export function useTranslation<N extends keyof Namespaces>(namespace: N) {
  const { t } = useI18Next(namespace)
  return { t: (key: keyof Namespaces[N] & string) => t(key) }
}
