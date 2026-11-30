<template>
  <section
    v-for="section in sections"
    :key="section.clause"
    :id="'clause-' + section.clause"
  >
    <h3>
      <a :href="section.url">§&nbsp;{{ section.clause }} · {{ section.title }}</a>
    </h3>
    <p>{{ section.text }}</p>
    <details
      v-if="section.entries.length"
      :open="route.hash.startsWith('#clause-' + section.clause + '.')"
    >
      <summary>{{ t('clauses') }} · {{ section.entries.length }}</summary>
      <ul>
        <li
          v-for="entry in section.entries"
          :key="entry.clause"
          :class="{ selected: route.hash === '#clause-' + entry.clause }"
          :id="'clause-' + entry.clause"
        >
          <a :href="entry.url">§&nbsp;{{ entry.clause }} · {{ entry.title }}</a>
          <p v-if="entry.text">{{ entry.text }}</p>
        </li>
      </ul>
    </details>
  </section>
</template>
<script setup lang="ts">
  import { useRoute } from 'vue-router'
  import { useTranslation } from '@process/i18next/useTranslation'
  import type { Article } from '@scriptalmanac/contracts'
  defineProps<{ sections: NonNullable<Article['sections']> }>()
  const route = useRoute()
  const { t } = useTranslation('pages_article')
</script>
<style scoped>
  section {
    max-width: 82ch;
    margin-block: 1.5rem;
  }
  section h3 {
    margin-bottom: 0.25rem;
  }
  section p {
    margin-block: 0.25rem 0.5rem;
  }
  a {
    color: var(--link);
    text-decoration: underline;
    text-underline-offset: 0.15em;
    overflow-wrap: anywhere;
  }
  summary {
    cursor: pointer;
    padding-block: 0.35rem;
  }
  .selected {
    border-inline-start: 3px solid var(--selected-line);
    padding-inline-start: 0.6rem;
    background: var(--collection-bg);
  }
  li + li {
    margin-top: 0.4rem;
  }
</style>
