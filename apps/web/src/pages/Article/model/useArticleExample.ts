import { computed, ref, watch, type Ref } from 'vue'
import { useTranslation } from '@process/i18next/useTranslation'
import type { Article } from '@scriptalmanac/contracts'

export function useArticleExample(data: Ref<Article | undefined>) {
  const { t } = useTranslation('pages_article')
  const copyState = ref('')
  const exampleId = ref(0)
  const example = computed(() => data.value?.examples[exampleId.value])
  watch(
    () => data.value?.slug,
    () => {
      exampleId.value = 0
      copyState.value = ''
    },
  )
  watch(exampleId, () => {
    copyState.value = ''
  })
  async function copy() {
    const current = example.value
    if (!current) return
    try {
      await navigator.clipboard.writeText(current.code)
      if (current === example.value) copyState.value = t('copied')
    } catch {
      if (current === example.value) copyState.value = t('copyError')
    }
  }
  return { copyState, exampleId, example, copy }
}
