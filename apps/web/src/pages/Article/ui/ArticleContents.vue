<template>
  <nav
    :aria-label="t('content')"
    class="article-contents"
  >
    <RouterLink
      v-for="id in articleSections"
      :key="id"
      v-slot="{ href, navigate }"
      :to="{ path: route.path, query: route.query, hash: '#' + id }"
      custom
    >
      <a
        @click="select($event, id, navigate)"
        :aria-current="active === id ? 'location' : undefined"
        :href="href"
        >{{ t(labels[id]) }}</a
      >
    </RouterLink>
  </nav>
</template>
<script setup lang="ts">
  import { useRoute } from 'vue-router'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { articleSections, type ArticleSection } from '@process/router/articlePosition'
  defineProps<{
    active: ArticleSection
    labels: { syntax: 'syntax' | 'overview'; behavior: 'behavior' | 'topics'; examples: 'example' }
  }>()
  const emit = defineEmits<{ select: [] }>()
  const route = useRoute()
  const { t } = useTranslation('pages_article')
  function select(event: MouseEvent, id: ArticleSection, navigate: (event: MouseEvent) => Promise<unknown>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    emit('select')
    void navigate(event).then(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }
</script>
<style scoped>
  .article-contents {
    display: grid;
    gap: 0.15rem;
  }
  .article-contents a {
    display: flex;
    align-items: center;
    min-height: 2rem;
    padding: 0.3rem 0.65rem;
    color: var(--muted);
    font-size: 0.9rem;
    border-inline-start: 3px solid transparent;
    border-radius: 0 0.35rem 0.35rem 0;
  }
  .article-contents a:hover {
    background: var(--syntax-bg);
  }
  .article-contents a[aria-current='location'] {
    border-color: var(--selected-line);
    background: var(--collection-bg);
    color: var(--ink);
    font-weight: 650;
  }
  @media (pointer: coarse) {
    .article-contents a {
      min-height: 44px;
    }
  }
</style>
