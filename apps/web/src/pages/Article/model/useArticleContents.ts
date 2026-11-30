import { useEventListener, useResizeObserver } from '@vueuse/core'
import { onScopeDispose, ref, watch, type Ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { articleSections, recordScroll, sectionFromHash, type ArticleSection } from '@process/router/articlePosition'

export function useArticleContents(article: Ref<HTMLElement | null>, ready: Ref<boolean>) {
  const route = useRoute()
  const router = useRouter()
  const active = ref<ArticleSection>('syntax')
  let timer: ReturnType<typeof setTimeout> | undefined

  function measure() {
    if (!ready.value || !article.value) return
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 2
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    let section: ArticleSection = 'syntax'
    for (const id of articleSections) {
      const heading = article.value.querySelector('#' + id)
      if (heading && (atEnd || heading.getBoundingClientRect().top <= offset)) section = id
    }
    active.value = section
  }

  function onScroll() {
    measure()
    clearTimeout(timer)
    if (!ready.value || !article.value) return
    const location = route.fullPath
    timer = setTimeout(() => {
      if (route.fullPath !== location || !ready.value || !article.value || (route.hash && !sectionFromHash(route.hash)))
        return
      void recordScroll(router, route, window.scrollY > 1 ? active.value : undefined)
    }, 150)
  }
  useEventListener('scroll', onScroll, { passive: true })
  useResizeObserver(article, measure)
  watch(
    [ready, () => route.path],
    () => {
      clearTimeout(timer)
      measure()
    },
    { flush: 'post' },
  )
  onScopeDispose(() => clearTimeout(timer))
  return active
}
