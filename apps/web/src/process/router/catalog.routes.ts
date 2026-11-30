import type { RouteRecordRaw } from 'vue-router'

export const catalogRoutes: RouteRecordRaw[] = [
  { path: '/', name: 'catalog', component: () => import('@pages/Catalog') },
  { path: '/language', name: 'language', component: () => import('@pages/Language') },
  { path: '/environments', name: 'environments', component: () => import('@pages/Environments') },
  { path: '/articles/:slug', name: 'article', component: () => import('@pages/Article') },
  { path: '/:pathMatch(.*)*', name: 'missing', component: () => import('@pages/Missing') },
]
