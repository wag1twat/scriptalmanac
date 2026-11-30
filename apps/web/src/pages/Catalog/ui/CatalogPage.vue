<template>
  <section
    aria-labelledby="hero-title"
    class="hero"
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
        ><i
          aria-hidden="true"
          class="pi pi-code" />{{ t('featured')
        }}<i
          aria-hidden="true"
          class="pi pi-chevron-right"
      /></RouterLink>
    </div>
    <div
      aria-hidden="true"
      class="hero-art"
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
    aria-labelledby="catalog-title"
    class="catalog"
  >
    <div class="catalog-heading tw:flex tw:items-center">
      <h2 id="catalog-title">{{ t('library') }}</h2>
      <label class="search-box tw:flex tw:items-center"
        ><i
          aria-hidden="true"
          class="pi pi-search" /><InputText
          @update:model-value="filter('q', $event ?? '')"
          :aria-label="t('search')"
          :model-value="query"
          :placeholder="t('placeholder')"
          data-testid="catalog-search"
          type="search"
          id="search"
          unstyled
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
        :aria-label="t('group')"
        class="filters tw:flex tw:items-center"
        role="group"
      >
        <button
          @click="filter('group', '')"
          :aria-pressed="!group"
        >
          <i
            aria-hidden="true"
            class="pi pi-book"
          />{{ t('all') }}<small>{{ data?.length }}</small>
        </button>
        <button
          v-for="{ name, slug } in groups"
          @click="filter('group', name)"
          :key="name"
          :aria-pressed="group === name"
        >
          <i
            :class="icon(slug)"
            aria-hidden="true"
            class="pi"
          />{{ name }}
        </button>
      </div>
      <div class="cards tw:grid">
        <RouterLink
          v-for="item in filtered"
          :key="item.slug"
          :class="'kind-' + item.slug.split('-')[0]"
          :to="{ name: 'article', params: { slug: item.slug } }"
          class="method"
          data-testid="catalog-method"
        >
          <div class="card-meta tw:flex tw:items-center">
            <span class="class-icon"
              ><i
                :class="icon(item.slug)"
                aria-hidden="true"
                class="pi" /></span
            ><span>{{ item.group }}</span
            ><i
              aria-hidden="true"
              class="pi pi-arrow-up-right card-open"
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
        {{ t('empty') }}
        <button @click="router.replace({ name: 'catalog' })">
          <i
            aria-hidden="true"
            class="pi pi-times"
          />{{ t('reset') }}
        </button>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
  import { onMounted, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { shortTitle } from '@shared/catalog'
  import { useCatalogFilters } from '../model/useCatalogFilters'
  const { t } = useTranslation('pages_catalog')
  const route = useRoute()
  const router = useRouter()
  const { data, isPending, isError, refetch, group, query, groups, filtered, filter } = useCatalogFilters()
  function icon(slug: string) {
    return slug.startsWith('array-') ? 'pi-code' : slug.startsWith('string-') ? 'pi-pencil' : 'pi-clone'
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

<style scoped src="./Catalog.css"></style>
