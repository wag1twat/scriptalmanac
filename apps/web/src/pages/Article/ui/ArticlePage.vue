<template>
  <div class="article-shell">
    <span
      v-if="isPending"
      class="sr-only"
      role="status"
      >{{ t('loading') }}</span
    >
    <div
      v-if="error"
      role="alert"
    >
      <h1>{{ missing ? t('missing') : t('error') }}</h1>
      <Button
        v-if="!missing"
        @click="refetch()"
        severity="secondary"
      >
        {{ t('retry') }}
      </Button>
    </div>
    <div
      v-else
      class="article-grid tw:grid"
    >
      <article :aria-busy="isPending">
        <template v-if="summary">
          <div class="article-meta">{{ summary.group }} <span>/</span> § {{ summary.clause }}</div>
          <h1 data-testid="article-title">{{ summary.title }}</h1>
          <p class="lead">{{ summary.summary }}</p>
        </template>
        <div
          v-else
          class="heading-loading"
        >
          <Skeleton width="28%" />
          <Skeleton
            height="3rem"
            width="80%"
          />
          <Skeleton
            height="1.5rem"
            width="92%"
          />
        </div>
        <h2 id="syntax">{{ t('syntax') }}</h2>
        <pre
          v-if="data"
          class="syntax"
        ><code>{{ data.syntax }}</code></pre>
        <Skeleton
          v-else
          height="4rem"
        />
        <h2 id="behavior">{{ t('behavior') }}</h2>
        <p v-if="data">{{ data.details }}</p>
        <div
          v-else
          class="body-loading"
        >
          <Skeleton
            v-for="width in ['96%', '90%', '94%', '72%']"
            :key="width"
            :width="width"
          />
        </div>
        <div
          v-if="data && (data.specNotes?.length || data.specNote)"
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
          v-if="data && data.examples.length > 1"
          class="filters tw:flex tw:items-center"
        >
          <Button
            v-for="(item, i) in data.examples"
            @click="exampleId = i"
            :key="item.title"
            :aria-pressed="i === exampleId"
            data-testid="article-example"
            unstyled
          >
            {{ item.title }}
          </Button>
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
            ><Button
              @click="copy"
              unstyled
            >
              <i
                :class="copyState === t('copied') ? 'pi-check' : 'pi-copy'"
                aria-hidden="true"
                class="pi"
              /><span aria-live="polite">{{ copyState || t('copy') }}</span>
            </Button>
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
        <Skeleton
          v-else-if="isPending"
          height="12rem"
        />
      </article>
      <aside>
        <h3>{{ t('content') }}</h3>
        <a href="#syntax">{{ t('syntax') }}</a
        ><a href="#behavior">{{ t('behavior') }}</a
        ><a href="#examples">{{ t('example') }}</a>
        <hr />
        <a
          v-if="data"
          :href="data.source"
          class="source"
          rel="noreferrer"
          target="_blank"
          >{{ t('source')
          }}<i
            aria-hidden="true"
            class="pi pi-arrow-up-right" /></a
        ><Skeleton
          v-else
          width="75%"
        />
        <small v-if="summary">{{ t('edition') }} · § {{ summary.clause }}</small>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { refDebounced } from '@vueuse/core'
  import { computed, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { useArticle, useCatalog } from '@infrastructure/repositories/articles/composables'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { useArticleExample } from '../model/useArticleExample'
  const { t } = useTranslation('pages_article')
  const route = useRoute()
  const slug = computed(() => String(route.params.slug))
  const { data: response, isPending, error, refetch, missing } = useArticle(slug)
  // Keep the last painted article during fast transitions. A slow request reveals the skeleton.
  const settledSlug = refDebounced(slug, 120)
  const data = computed<typeof response.value>(
    (previous) => response.value ?? (isPending.value && slug.value !== settledSlug.value ? previous : undefined),
  )
  const catalog = useCatalog()
  const summary = computed(() => data.value ?? catalog.data.value?.find((item) => item.slug === slug.value))
  const { copyState, exampleId, example, copy } = useArticleExample(data)
  watch(
    summary,
    (article) => {
      if (!import.meta.env.SSR) document.title = (article?.title ?? t('catalog')) + ' — Script Almanac'
    },
    { immediate: true },
  )
</script>

<style scoped src="./Article.css"></style>
