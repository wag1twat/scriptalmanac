<template>
  <div class="article-shell">
    <RouterLink
      class="back tw:flex tw:items-center"
      to="/"
      ><i
        aria-hidden="true"
        class="pi pi-arrow-left"
      />{{ t('catalog') }}</RouterLink
    >
    <p
      v-if="isPending"
      role="status"
    >
      {{ t('loading') }}
    </p>
    <div
      v-else-if="error"
      role="alert"
    >
      <h1>{{ missing ? t('missing') : t('error') }}</h1>
      <button
        v-if="!missing"
        @click="refetch()"
      >
        {{ t('retry') }}
      </button>
    </div>
    <div
      v-else-if="data"
      class="article-grid tw:grid"
    >
      <article>
        <div class="article-meta">{{ data.group }} <span>/</span> § {{ data.clause }}</div>
        <h1 data-testid="article-title">{{ data.title }}</h1>
        <p class="lead">{{ data.summary }}</p>
        <h2 id="syntax">{{ t('syntax') }}</h2>
        <pre class="syntax"><code>{{ data.syntax }}</code></pre>
        <h2 id="behavior">{{ t('behavior') }}</h2>
        <p>{{ data.details }}</p>
        <div
          v-if="data.specNotes?.length || data.specNote"
          class="spec-note"
        >
          <ul v-if="data.specNotes?.length">
            <li
              v-for="note in data.specNotes"
              :key="note.title"
            >
              <strong>{{ note.title }}</strong> {{ note.text }}
              <a
                v-if="note.reference"
                :href="note.reference.url"
                >{{ note.reference.label }}</a
              >
            </li>
          </ul>
          <p v-else>{{ data.specNote }}</p>
          <a :href="data.source">{{ t('edition') }} · § {{ data.clause }}</a>
        </div>
        <h2 id="examples">{{ t('example') }}</h2>
        <div
          v-if="data.examples.length > 1"
          class="filters tw:flex tw:items-center"
        >
          <button
            v-for="(item, i) in data.examples"
            @click="exampleId = i"
            :key="item.title"
            :aria-pressed="i === exampleId"
            data-testid="article-example"
          >
            {{ item.title }}
          </button>
        </div>
        <div
          v-if="example"
          class="codebox"
        >
          <div class="codebar tw:flex tw:items-center">
            <span
              ><i
                aria-hidden="true"
                class="pi pi-file"
              />{{ t('language') }}</span
            ><button @click="copy">
              <i
                :class="copyState === t('copied') ? 'pi-check' : 'pi-copy'"
                aria-hidden="true"
                class="pi"
              /><span aria-live="polite">{{ copyState || t('copy') }}</span>
            </button>
          </div>
          <pre><code>{{ example.code }}</code></pre>
          <div class="output">
            <span
              ><i
                aria-hidden="true"
                class="pi pi-chevron-right"
              />{{ t('result') }}</span
            >
            <pre data-testid="example-output">{{ example.output }}</pre>
          </div>
        </div>
      </article>
      <aside>
        <h3>{{ t('content') }}</h3>
        <a href="#syntax">{{ t('syntax') }}</a
        ><a href="#behavior">{{ t('behavior') }}</a
        ><a href="#examples">{{ t('example') }}</a>
        <hr />
        <a
          :href="data.source"
          class="source"
          rel="noreferrer"
          target="_blank"
          >{{ t('source')
          }}<i
            aria-hidden="true"
            class="pi pi-arrow-up-right" /></a
        ><small>{{ t('edition') }} · § {{ data.clause }}</small>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { useArticle } from '@infrastructure/repositories/articles/composables'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { useArticleExample } from '../model/useArticleExample'
  const { t } = useTranslation('pages_article')
  const route = useRoute()
  const slug = computed(() => String(route.params.slug))
  const { data, isPending, error, refetch, missing } = useArticle(slug)
  const { copyState, exampleId, example, copy } = useArticleExample(data, slug)
  watch(
    data,
    (article) => {
      if (!import.meta.env.SSR) document.title = (article?.title ?? t('catalog')) + ' — Script Almanac'
    },
    { immediate: true },
  )
</script>

<style scoped src="./Article.css"></style>
