<template>
  <CatalogTree
    @clear="search('')"
    @retry="refetch()"
    @select="emit('select')"
    :children-label="t('children')"
    :empty-label="t('empty')"
    :error="isError"
    :error-label="t('error')"
    :groups="groups"
    :loading-label="t('loading')"
    :pending="isPending"
    :query="query"
    :reset-label="t('reset')"
    :retry-label="t('retry')"
    class="language-tree"
    storage-key="almanac:language-tree"
  >
    <CatalogSearch
      v-if="!inPage"
      @search="search"
      :label="t('search')"
      :placeholder="t('placeholder')"
      :query="query"
    />
    <RouterLink
      v-if="!inPage"
      @click="select"
      :to="{ name: 'language' }"
      class="catalog-link"
      >{{ t('browse') }}</RouterLink
    >
  </CatalogTree>
</template>
<script setup lang="ts">
  import { computed } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useCatalog } from '@infrastructure/repositories/articles/composables'
  import { useTranslation } from '@process/i18next/useTranslation'
  import CatalogSearch from '@shared/ui/CatalogSearch.vue'
  import CatalogTree from '@shared/ui/CatalogTree.vue'
  import type { ArticleSummary } from '@scriptalmanac/contracts'
  const props = defineProps<{ inPage?: boolean }>()
  const emit = defineEmits<{ select: [] }>()
  const { t } = useTranslation('features_widgets_language_tree')
  const route = useRoute()
  const router = useRouter()
  const query = computed(() => (!props.inPage && typeof route.query.language === 'string' ? route.query.language : ''))
  function search(value: string) {
    void router.replace({ path: route.path, hash: route.hash, query: { ...route.query, language: value || undefined } })
  }
  const { data, isPending, isError, refetch } = useCatalog()
  const groups = computed(() => {
    const groups = new Map<string, ArticleSummary[]>()
    const term = query.value.trim().toLowerCase()
    for (let chapter of data.value ?? []) {
      if (chapter.kind !== 'chapter') continue
      if (term && ![chapter.title, chapter.group, chapter.clause].some((text) => text.toLowerCase().includes(term))) {
        const headings = chapter.headings?.filter((item) =>
          (item.title + ' ' + item.clause).toLowerCase().includes(term),
        )
        if (!headings?.length) continue
        chapter = { ...chapter, headings }
      }
      const group = groups.get(chapter.group)
      if (group) group.push(chapter)
      else groups.set(chapter.group, [chapter])
    }
    return Array.from(groups, ([name, items]) => ({ name, items }))
  })
  function select(event: MouseEvent) {
    if (!event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && event.button === 0) emit('select')
  }
</script>
