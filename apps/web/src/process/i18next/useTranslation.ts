import i18next from 'i18next'
import { labels } from './ru'

const ready = i18next.init({ lng: 'ru', resources: { ru: labels }, returnNull: false })
export const initTranslation = () => ready
export const useTranslation = <N extends keyof typeof labels>(namespace: N) => ({
  t: (key: keyof (typeof labels)[N] & string) => i18next.t(key, { ns: namespace }),
})
