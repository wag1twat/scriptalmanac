import { createRouter, createMemoryHistory, createWebHistory } from 'vue-router'

export const makeRouter = () =>
  createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: [
      { path: '/', name: 'catalog', component: () => import('@pages/Catalog') },
      { path: '/articles/:slug', name: 'article', component: () => import('@pages/Article') },
      { path: '/:pathMatch(.*)*', name: 'missing', component: () => import('@pages/Missing') },
    ],
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash }
      if (to.path !== from.path) return { top: 0 }
    },
  })
