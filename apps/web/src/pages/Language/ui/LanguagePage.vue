<template>
  <article class="article-shell language">
    <h1>{{ t('title') }}</h1>
    <p class="lead">{{ t('intro') }}</p>
    <label for="clause-search">{{ t('search') }}</label>
    <CatalogSearch
      @search="search"
      :label="t('search')"
      :maxlength="160"
      :placeholder="t('placeholder')"
      :query="term"
      id="clause-search"
    />
    <template v-if="term.trim()">
      <p
        v-if="matches.isError.value"
        role="alert"
      >
        {{ t('error') }} <Button @click="matches.refetch()">{{ t('retry') }}</Button>
      </p>
      <p
        v-else-if="term.trim() !== settled || matches.isPending.value"
        role="status"
      >
        {{ t('loading') }}
      </p>
      <template v-else>
        <p role="status">{{ matches.data.value?.length || matchingChapters.length ? t('results') : t('empty') }}</p>
        <ul class="catalog-menu matches">
          <li
            v-for="match in matches.data.value"
            :key="match.clause"
          >
            <RouterLink
              :to="{ name: 'article', params: { slug: match.slug }, hash: '#clause-' + match.clause }"
              class="catalog-link"
              >§&nbsp;{{ match.clause }} · {{ match.title }}</RouterLink
            >
          </li>
          <li
            v-for="chapter in matchingChapters"
            :key="chapter.slug"
          >
            <RouterLink
              :to="{ name: 'article', params: { slug: chapter.slug } }"
              class="catalog-link"
              >§&nbsp;{{ chapter.clause }} · {{ chapter.title }}</RouterLink
            >
          </li>
        </ul>
      </template>
    </template>
    <LanguageTree
      v-else
      in-page
    />
    <p>
      <a
        :href="notice"
        class="notice-link"
        >{{ t('notice') }}</a
      >
    </p>
  </article>
</template>
<script setup lang="ts">
  import { refDebounced } from '@vueuse/core'
  import { computed, onMounted } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { LanguageTree } from '@features/Widgets/LanguageTree'
  import { useCatalog, useClauseSearch } from '@infrastructure/repositories/articles/composables'
  import { useTranslation } from '@process/i18next/useTranslation'
  import CatalogSearch from '@shared/ui/CatalogSearch.vue'
  import notice from '../ecma262-notice.txt?url&no-inline'
  const { t } = useTranslation('pages_language')
  const { data } = useCatalog()
  const route = useRoute()
  const router = useRouter()
  const term = computed(() => (typeof route.query.topic === 'string' ? route.query.topic : ''))
  const settled = refDebounced(
    computed(() => term.value.trim()),
    160,
  )
  const matches = useClauseSearch(settled)
  const matchingChapters = computed(() =>
    (data.value ?? []).filter(
      (item) =>
        item.kind === 'chapter' &&
        (item.title.toLowerCase().includes(settled.value.toLowerCase()) || item.clause === settled.value),
    ),
  )
  function search(value: string) {
    void router.replace({ path: route.path, query: { ...route.query, topic: value || undefined } })
  }
  onMounted(() => {
    document.title = t('title') + ' — Script Almanac'
  })
</script>
<style scoped>
  label {
    display: block;
    font-weight: 600;
    margin-block: 1.5rem 0.4rem;
  }
  .language > :deep(.p-iconfield) {
    max-width: 42rem;
  }
  .matches {
    display: block;
    max-width: 82ch;
    list-style: none;
    padding: 0;
  }
  .language > p {
    max-inline-size: 72ch;
  }
  .notice-link {
    color: var(--muted);
    text-decoration: underline;
    font-size: 0.85rem;
  }
  .language-tree {
    max-width: 72ch;
    margin-block: 1rem;
  }
</style>
