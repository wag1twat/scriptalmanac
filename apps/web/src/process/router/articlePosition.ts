import type { RouteLocationNormalizedLoaded, Router } from 'vue-router'

export const articleSections = ['syntax', 'behavior', 'examples'] as const
export type ArticleSection = (typeof articleSections)[number]
export const sectionFromHash = (hash: string) => articleSections.find((id) => '#' + id === hash)

export function rememberSection(path: string, section?: ArticleSection) {
  try {
    if (section) sessionStorage.setItem('almanac:reading:' + path, section)
    else sessionStorage.removeItem('almanac:reading:' + path)
  } catch {
    // Fragment links still work when browser storage is unavailable.
  }
}

export function rememberedSection(path: string) {
  try {
    return sectionFromHash('#' + sessionStorage.getItem('almanac:reading:' + path))
  } catch {
    return undefined
  }
}

// A fragment written by the scroll tracker must leave the viewport where the reader put it.
let passive: { from: string; to: string } | undefined
export async function recordScroll(router: Router, route: RouteLocationNormalizedLoaded, section?: ArticleSection) {
  const target = { path: route.path, query: route.query, hash: section ? '#' + section : '' }
  rememberSection(route.path, section)
  if (route.hash === target.hash) return
  const change = { from: route.fullPath, to: router.resolve(target).fullPath }
  passive = change
  const failure = await router.replace(target)
  if (failure && passive === change) passive = undefined
}

export function consumePassiveScroll(from: string, to: string) {
  const matches = passive?.from === from && passive.to === to
  passive = undefined
  return matches
}

export function readyForArticleScroll(path: string, signal: AbortSignal) {
  const ready = () => document.querySelector('[data-reading-path]')?.getAttribute('data-reading-path') === path
  if (ready() || signal.aborted) return
  return new Promise<void>((resolve) => {
    const finish = () => {
      observer.disconnect()
      signal.removeEventListener('abort', finish)
      resolve()
    }
    const observer = new MutationObserver(() => {
      if (ready()) finish()
    })
    signal.addEventListener('abort', finish, { once: true })
    observer.observe(document.getElementById('app')!, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-reading-path'],
    })
  })
}
