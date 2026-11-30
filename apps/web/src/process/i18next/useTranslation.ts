import i18next from 'i18next'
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
const ready = i18next.init({ lng: 'ru', fallbackLng: 'ru', resources, returnNull: false })
export const initTranslation = () => ready
export const useTranslation = <N extends keyof Namespaces>(namespace: N) => ({
  t: (key: keyof Namespaces[N] & string) => i18next.t(key, { ns: namespace }),
})
