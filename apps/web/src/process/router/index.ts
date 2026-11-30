import { createRouter, createMemoryHistory, createWebHistory } from 'vue-router'
import { catalogRoutes } from './catalog.routes'

export const makeRouter = () =>
  createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: catalogRoutes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.hash) {
        const top = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
        return { el: to.hash, top }
      }
      if (to.path !== from.path) return { top: 0 }
    },
  })
