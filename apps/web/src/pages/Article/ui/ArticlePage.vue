<template>
  <div
    :data-reading-path="ready || error ? route.path : undefined"
    class="article-shell"
  >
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
      <article
        ref="articleElement"
        :aria-busy="isPending"
      >
        <template v-if="summary">
          <div class="article-meta">{{ summary.group }} <span>/</span> §&nbsp;{{ summary.clause }}</div>
          <h1 data-testid="article-title"><MethodName :name="summary.title" /></h1>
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
        <details
          ref="compactContents"
          class="compact-contents"
        >
          <summary>
            <span>{{ t('content') }}</span
            ><strong>{{ t(active === 'examples' ? 'example' : active) }}</strong
            ><i
              aria-hidden="true"
              class="pi pi-chevron-down"
            />
          </summary>
          <ArticleContents
            @select="closeContents"
            :active="active"
          />
        </details>
        <h2
          tabindex="-1"
          id="syntax"
        >
          {{ t('syntax') }}
        </h2>
        <pre
          v-if="data"
          :aria-label="t('syntax')"
          class="syntax"
          role="region"
          tabindex="0"
        ><code>{{ data.syntax }}</code></pre>
        <Skeleton
          v-else
          height="4rem"
        />
        <h2
          tabindex="-1"
          id="behavior"
        >
          {{ t('behavior') }}
        </h2>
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
          <a
            :href="data.source"
            class="spec-citation"
            >{{ t('edition') }} · §&nbsp;{{ data.clause }}</a
          >
        </div>
        <h2
          tabindex="-1"
          id="examples"
        >
          {{ t('example') }}
        </h2>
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
        <KeepAlive :max="8">
          <ExamplePlayground
            v-if="example && data"
            :key="data.slug + '/' + exampleId"
            :example="example"
          />
        </KeepAlive>
        <Skeleton
          v-if="isPending && !example"
          height="12rem"
        />
      </article>
      <aside>
        <h3>{{ t('content') }}</h3>
        <ArticleContents :active="active" />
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
        <small
          v-if="summary"
          class="spec-citation"
          >{{ t('edition') }} · §&nbsp;{{ summary.clause }}</small
        >
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { refDebounced } from '@vueuse/core'
  import { computed, ref, useTemplateRef, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { useArticle, useCatalog } from '@infrastructure/repositories/articles/composables'
  import { useTranslation } from '@process/i18next/useTranslation'
  import MethodName from '@shared/ui/MethodName.vue'
  import ArticleContents from './ArticleContents.vue'
  import ExamplePlayground from './ExamplePlayground.vue'
  import { useArticleContents } from '../model/useArticleContents'
  const { t } = useTranslation('pages_article')
  const route = useRoute()
  const slug = computed(() => String(route.params.slug))
  const { data: response, isPending, error, refetch, missing } = useArticle(slug)
  // Keep the last painted article during fast transitions. A slow request reveals the skeleton.
  const settledSlug = refDebounced(slug, 120)
  const data = computed<typeof response.value>(
    (previous) => response.value ?? (isPending.value && slug.value !== settledSlug.value ? previous : undefined),
  )
  const compactContents = useTemplateRef<HTMLDetailsElement>('compactContents')
  function closeContents() {
    if (compactContents.value) compactContents.value.open = false
  }
  const articleElement = useTemplateRef<HTMLElement>('articleElement')
  const ready = computed(() => !isPending.value && data.value?.slug === slug.value)
  const active = useArticleContents(articleElement, ready)
  const catalog = useCatalog()
  const summary = computed(() => data.value ?? catalog.data.value?.find((item) => item.slug === slug.value))
  const exampleId = ref(0)
  const example = computed(() => data.value?.examples[exampleId.value])
  watch(
    () => data.value?.slug,
    () => {
      exampleId.value = 0
    },
  )
  watch(
    summary,
    (article) => {
      if (!import.meta.env.SSR) document.title = (article?.title ?? t('catalog')) + ' — Script Almanac'
    },
    { immediate: true },
  )
</script>

<style scoped src="./Article.css"></style>
