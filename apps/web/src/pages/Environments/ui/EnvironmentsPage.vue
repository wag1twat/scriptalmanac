<template>
  <article class="article-shell environments">
    <h1>{{ t('title') }}</h1>
    <p class="lead">{{ t('intro') }}</p>
    <p>
      {{ t('host') }}
      <a href="https://tc39.es/ecma262/2025/multipage/overview.html#sec-hosts-and-implementations">{{ t('spec') }}</a>
    </p>

    <h2>{{ t('where') }}</h2>
    <ArticleNotes :notes="platformNotes" />
    <h2>{{ t('compare') }}</h2>
    <ArticleNotes :notes="comparisonNotes" />
    <p class="editor-note">{{ t('editor') }}</p>
  </article>
</template>

<script setup lang="ts">
  import { computed, onMounted } from 'vue'
  import { useTranslation } from '@process/i18next/useTranslation'
  import ArticleNotes from '@shared/ui/ArticleNotes.vue'
  const { t } = useTranslation('pages_environments')
  const platforms = [
    {
      title: 'browserTitle',
      body: 'browser',
      source: 'browserSource',
      url: 'https://html.spec.whatwg.org/multipage/webappapis.html#integration-with-the-javascript-agent-formalism',
    },
    {
      title: 'nodeTitle',
      body: 'node',
      source: 'nodeSource',
      url: 'https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser',
    },
    { title: 'd8Title', body: 'd8', source: 'd8Source', url: 'https://v8.dev/docs/d8' },
  ] as const
  const platformNotes = computed(() =>
    platforms.map((platform) => ({
      title: t(platform.title),
      text: t(platform.body),
      reference: { label: t(platform.source), url: platform.url },
    })),
  )
  const comparisonNotes = computed(() => [
    { title: t('apiTitle'), text: t('api') },
    { title: t('versionTitle'), text: t('version') },
    {
      title: t('outputTitle'),
      text: t('output'),
      reference: { label: t('consoleSource'), url: 'https://console.spec.whatwg.org/#printer' },
    },
  ])
  onMounted(() => {
    document.title = t('title') + ' — Script Almanac'
  })
</script>

<style scoped>
  .environments {
    padding-block-end: 1rem;
  }
  .environments > p {
    max-inline-size: 82ch;
  }
  .environments a {
    color: var(--link);
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
  .editor-note {
    border-inline-start: 3px solid var(--selected-line);
    padding-inline-start: 1rem;
    margin-block-start: 2rem;
    color: var(--muted);
  }
</style>
