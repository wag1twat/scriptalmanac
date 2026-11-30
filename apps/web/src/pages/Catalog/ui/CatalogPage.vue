<script setup lang="ts">
  import { onMounted, watch } from 'vue'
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
  import { useCatalogFilters } from '../model/useCatalogFilters'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { shortTitle } from '@shared/catalog'
  const { t } = useTranslation('pages_catalog')
  const route = useRoute()
  const router = useRouter()
  const { data, isPending, isError, refetch, group, query, groups, filtered, filter } = useCatalogFilters()
  function icon(slug: string) {
    return slug.startsWith('array-') ? Brackets : slug.startsWith('string-') ? CaseSensitive : Layers3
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
        class="hero-action tw:flex tw:items-center"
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
        <div class="plate face">
          <span>{{ t('mark') }}</span>
        </div>
      </div>
    </div>
  </section>
  <section
    class="catalog"
    aria-labelledby="catalog-title"
  >
    <div class="catalog-heading tw:flex tw:items-center">
      <h2 id="catalog-title">{{ t('library') }}</h2>
      <label class="search-box tw:flex tw:items-center"
        ><Search :size="17" /><input
          id="search"
          data-testid="catalog-search"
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
        class="filters tw:flex tw:items-center"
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
          v-for="{ name, slug } in groups"
          :key="name"
          :aria-pressed="group === name"
          @click="filter('group', name)"
        >
          <component
            :is="icon(slug)"
            :size="15"
          />{{ name }}
        </button>
      </div>
      <div class="cards tw:grid">
        <RouterLink
          v-for="item in filtered"
          data-testid="catalog-method"
          :key="item.slug"
          :to="{ name: 'article', params: { slug: item.slug } }"
          class="method"
          :class="'kind-' + item.slug.split('-')[0]"
        >
          <div class="card-meta tw:flex tw:items-center">
            <span class="class-icon"
              ><component
                :is="icon(item.slug)"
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

<style scoped src="./Catalog.css"></style>
