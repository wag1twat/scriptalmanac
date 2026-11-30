<script setup lang="ts">
  import { computed, onMounted, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import {
    ArrowUpRight,
    Brackets,
    CaseSensitive,
    ChevronRight,
    Code2,
    Layers3,
    Library,
    Search,
    X,
  } from 'lucide-vue-next'
  import { useCatalog } from '@infrastructure/repositories/articles/composables/useCatalog'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { shortTitle } from '@shared/catalog'
  const { t } = useTranslation('catalog')
  const route = useRoute()
  const router = useRouter()
  const { data, isPending, isError, refetch } = useCatalog()
  const group = computed(() => (typeof route.query.group === 'string' ? route.query.group : ''))
  const query = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
  function filter(key: string, value: string) {
    void router.replace({ query: { ...route.query, [key]: value || undefined } })
  }
  const groups = computed(() => [...new Set(data.value?.map((item) => item.group))])
  const filtered = computed(() =>
    (data.value ?? []).filter(
      (item) =>
        (!group.value || item.group === group.value) &&
        [item.title, shortTitle(item.title), item.summary, item.group]
          .join(' ')
          .toLowerCase()
          .includes(query.value.trim().toLowerCase()),
    ),
  )
  function icon(group: string) {
    return group === 'Массивы' ? Brackets : group === 'Строки' ? CaseSensitive : Layers3
  }
  onMounted(() => {
    document.title = t('intro') + ' JavaScript — Script Almanac'
    if (route.hash === '#search') document.getElementById('search')?.focus()
  })
  watch(
    () => route.hash,
    (hash) => {
      if (hash === '#search') document.getElementById('search')?.focus()
    },
  )
</script>
<template>
  <section
    class="hero"
    aria-labelledby="hero-title"
  >
    <div class="hero-copy">
      <div class="edition"><i />{{ t('reference') }}</div>
      <h1 id="hero-title">
        {{ t('intro') }}<br /><em>{{ t('language') }}</em>
      </h1>
      <p>{{ t('description') }}</p>
      <RouterLink
        class="hero-action"
        to="/articles/array-map"
        ><Code2 :size="17" />{{ t('featured') }}<ChevronRight :size="16"
      /></RouterLink>
    </div>
    <div
      class="hero-art"
      aria-hidden="true"
    >
      <div class="iso">
        <div class="plate base" />
        <div class="plate mid" />
        <div class="plate face"><span>JS</span></div>
      </div>
    </div>
  </section>
  <section
    class="catalog"
    aria-labelledby="catalog-title"
  >
    <div class="catalog-heading">
      <h2 id="catalog-title">{{ t('library') }}</h2>
      <label class="search-box"
        ><Search :size="17" /><input
          id="search"
          type="search"
          :aria-label="t('search')"
          :placeholder="t('placeholder')"
          :value="query"
          @input="filter('q', ($event.target as HTMLInputElement).value)"
      /></label>
    </div>
    <div
      v-if="isPending"
      class="notice"
      role="status"
    >
      {{ t('loading') }}
    </div>
    <div
      v-else-if="isError"
      class="notice"
      role="alert"
    >
      {{ t('error') }} <button @click="refetch()">{{ t('retry') }}</button>
    </div>
    <template v-else>
      <div
        class="filters"
        role="group"
        :aria-label="t('group')"
      >
        <button
          :aria-pressed="!group"
          @click="filter('group', '')"
        >
          <Library :size="15" />{{ t('all') }}<small>{{ data?.length }}</small>
        </button>
        <button
          v-for="name in groups"
          :key="name"
          :aria-pressed="group === name"
          @click="filter('group', name)"
        >
          <component
            :is="icon(name)"
            :size="15"
          />{{ name }}
        </button>
      </div>
      <div class="cards">
        <RouterLink
          v-for="item in filtered"
          :key="item.slug"
          :to="{ name: 'article', params: { slug: item.slug } }"
          class="method"
          :class="'kind-' + item.slug.split('-')[0]"
        >
          <div class="card-meta">
            <span class="class-icon"
              ><component
                :is="icon(item.group)"
                :size="20" /></span
            ><span>{{ item.group }}</span
            ><ArrowUpRight
              class="card-open"
              :size="17"
            />
          </div>
          <h3>{{ shortTitle(item.title) }}</h3>
          <p>{{ item.summary }}</p>
          <div class="clause">§ {{ item.clause }}</div>
        </RouterLink>
      </div>
      <div
        v-if="!filtered.length"
        class="notice"
      >
        {{ t('empty') }} <button @click="router.replace({ name: 'catalog' })"><X :size="14" />{{ t('reset') }}</button>
      </div>
    </template>
  </section>
</template>
