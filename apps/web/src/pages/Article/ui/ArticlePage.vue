<script setup lang="ts">
  import { computed, ref, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { ArrowLeft, ArrowUpRight, Check, Copy, FileCode2, Terminal } from 'lucide-vue-next'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { useArticle, isMissing } from '@infrastructure/repositories/articles/composables/useArticle'
  const { t } = useTranslation('article')
  const route = useRoute()
  const slug = computed(() => String(route.params.slug))
  const { data, isPending, error, refetch } = useArticle(slug)
  const copyState = ref('')
  const exampleId = ref(0)
  const example = computed(() => data.value?.examples[exampleId.value])
  watch(slug, () => {
    exampleId.value = 0
    copyState.value = ''
  })
  watch(exampleId, () => {
    copyState.value = ''
  })
  watch(
    data,
    (article) => {
      if (!import.meta.env.SSR) document.title = (article?.title ?? t('catalog')) + ' — Script Almanac'
    },
    { immediate: true },
  )
  async function copy() {
    const current = example.value
    if (!current) return
    try {
      await navigator.clipboard.writeText(current.code)
      if (current === example.value) copyState.value = t('copied')
    } catch {
      copyState.value = t('copyError')
    }
  }
</script>
<template>
  <div class="article-shell">
    <RouterLink
      to="/"
      class="back"
      ><ArrowLeft :size="16" />{{ t('catalog') }}</RouterLink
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
      <h1>{{ isMissing(error) ? t('missing') : t('error') }}</h1>
      <button
        v-if="!isMissing(error)"
        @click="refetch()"
      >
        {{ t('retry') }}
      </button>
    </div>
    <div
      v-else-if="data"
      class="article-grid"
    >
      <article>
        <div class="article-meta">{{ data.group }} <span>/</span> § {{ data.clause }}</div>
        <h1>{{ data.title }}</h1>
        <p class="lead">{{ data.summary }}</p>
        <h2 id="syntax">{{ t('syntax') }}</h2>
        <pre class="syntax"><code>{{ data.syntax }}</code></pre>
        <h2 id="behavior">{{ t('behavior') }}</h2>
        <p>{{ data.details }}</p>
        <h2 id="examples">{{ t('example') }}</h2>
        <div
          v-if="data.examples.length > 1"
          class="filters"
        >
          <button
            v-for="(item, i) in data.examples"
            :key="item.title"
            :aria-pressed="i === exampleId"
            @click="exampleId = i"
          >
            {{ item.title }}
          </button>
        </div>
        <div
          v-if="example"
          class="codebox"
        >
          <div class="codebar">
            <span><FileCode2 :size="16" />JavaScript</span
            ><button @click="copy">
              <component
                :is="copyState === t('copied') ? Check : Copy"
                :size="15"
              /><span aria-live="polite">{{ copyState || t('copy') }}</span>
            </button>
          </div>
          <pre><code>{{ example.code }}</code></pre>
          <div class="output">
            <span><Terminal :size="15" />{{ t('result') }}</span>
            <pre>{{ example.output }}</pre>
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
          target="_blank"
          rel="noreferrer"
          >{{ t('source') }}<ArrowUpRight :size="14" /></a
        ><small>ECMAScript 2025 · § {{ data.clause }}</small>
      </aside>
    </div>
  </div>
</template>
