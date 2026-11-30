<template>
  <article class="article-shell environments">
    <h1>{{ t('title') }}</h1>
    <p class="intro">{{ t('intro') }}</p>
    <p>
      {{ t('host') }}
      <a href="https://tc39.es/ecma262/2025/multipage/overview.html#sec-hosts-and-implementations">{{ t('spec') }}</a>
    </p>

    <h2>{{ t('where') }}</h2>
    <div class="platforms">
      <section
        v-for="platform in platforms"
        :key="platform.title"
      >
        <h3>{{ t(platform.title) }}</h3>
        <p>{{ t(platform.body) }}</p>
        <a :href="platform.url">{{ t(platform.source) }}</a>
      </section>
    </div>

    <h2>{{ t('compare') }}</h2>
    <dl>
      <dt>{{ t('apiTitle') }}</dt>
      <dd>{{ t('api') }}</dd>
      <dt>{{ t('versionTitle') }}</dt>
      <dd>{{ t('version') }}</dd>
      <dt>{{ t('outputTitle') }}</dt>
      <dd>
        {{ t('output') }} <a href="https://console.spec.whatwg.org/#printer">{{ t('consoleSource') }}</a>
      </dd>
    </dl>
    <p class="editor-note">{{ t('editor') }}</p>
  </article>
</template>

<script setup lang="ts">
  import { onMounted } from 'vue'
  import { useTranslation } from '@process/i18next/useTranslation'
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
  onMounted(() => {
    document.title = t('title') + ' — Script Almanac'
  })
</script>

<style scoped>
  .environments {
    padding-block-end: 1rem;
  }
  .intro,
  .environments > p,
  .environments dl {
    max-inline-size: 74ch;
  }
  .intro {
    font-size: 1.15rem;
  }
  .platforms {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
    gap: 1rem;
  }
  .platforms section {
    padding: 1rem 1.25rem;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: var(--surface);
  }
  .platforms h3,
  .environments dd {
    margin: 0;
  }
  .environments dt {
    margin-block: 1rem 0.25rem;
    font-weight: 650;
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
