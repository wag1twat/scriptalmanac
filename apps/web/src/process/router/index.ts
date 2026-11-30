import { createRouter, createMemoryHistory, createWebHistory } from 'vue-router'
import {
  consumePassiveScroll,
  readyForArticleScroll,
  rememberedSection,
  rememberSection,
  sectionFromHash,
} from './articlePosition'
import { catalogRoutes } from './catalog.routes'

export function makeRouter() {
  let pending: AbortController | undefined
  return createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: catalogRoutes,
    async scrollBehavior(to, from, saved) {
      pending?.abort()
      if (consumePassiveScroll(from.fullPath, to.fullPath)) return
      const changedPage = to.path !== from.path
      if (to.fullPath !== from.fullPath && !changedPage && to.hash === from.hash && !saved) return
      let hash = to.hash
      if (to.name === 'article') {
        const section = sectionFromHash(hash)
        if (section) rememberSection(to.path, section)
        if (!hash && changedPage && !saved) {
          const previous = rememberedSection(to.path)
          if (previous) hash = '#' + previous
        }
        if (hash || saved) {
          const request = new AbortController()
          pending = request
          await readyForArticleScroll(to.path, request.signal)
          await document.fonts.ready
          if (request.signal.aborted) return
        }
      }
      if (hash) {
        const el = document.getElementById(hash.slice(1))
        if (el) return { el, top: Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) }
      }
      if (saved) return saved
      if (changedPage) return { top: 0 }
    },
  })
}
