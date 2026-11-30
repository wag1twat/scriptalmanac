<template>
  <nav
    aria-labelledby="method-menu-title"
    class="method-catalog"
  >
    <h2 id="method-menu-title">{{ t('library') }}</h2>
    <label class="menu-search tw:flex tw:items-center">
      <i
        aria-hidden="true"
        class="pi pi-search"
      />
      <InputText
        @update:model-value="filter('q', $event ?? '')"
        :aria-label="t('search')"
        :model-value="query"
        :placeholder="t('placeholder')"
        data-testid="catalog-search"
        type="search"
        id="search"
        unstyled
      />
    </label>
    <p
      v-if="isPending"
      role="status"
    >
      {{ t('loading') }}
    </p>
    <div
      v-else-if="isError"
      role="alert"
    >
      {{ t('error') }}
      <button
        @click="refetch()"
        type="button"
      >
        {{ t('retry') }}
      </button>
    </div>
    <template v-else>
      <select
        @change="filter('group', ($event.target as HTMLSelectElement).value)"
        :aria-label="t('group')"
        :value="group"
        class="menu-group"
      >
        <option value="">{{ t('all') }}</option>
        <option
          v-for="name in groups"
          :key="name"
          :value="name"
        >
          {{ name }}
        </option>
      </select>
      <section
        v-for="section in sections"
        :key="section.name"
      >
        <h3>{{ section.name }}</h3>
        <ul>
          <li
            v-for="item in section.items"
            :key="item.slug"
          >
            <RouterLink
              @click="selectMethod"
              :title="item.summary"
              :to="{ name: 'article', params: { slug: item.slug } }"
              data-testid="catalog-method"
            >
              {{ item.title }}
            </RouterLink>
          </li>
        </ul>
      </section>
      <div
        v-if="!sections.length"
        role="status"
      >
        <p>{{ t('empty') }}</p>
        <button
          @click="reset"
          type="button"
        >
          {{ t('reset') }}
        </button>
      </div>
    </template>
  </nav>
</template>

<script setup lang="ts">
  import { useTranslation } from '@process/i18next/useTranslation'
  import { useCatalogFilters } from './model/useCatalogFilters'
  const { t } = useTranslation('features_widgets_method_catalog')
  const { isPending, isError, refetch, group, query, groups, sections, filter, reset } = useCatalogFilters()
  const emit = defineEmits<{ select: [] }>()
  function selectMethod(event: MouseEvent) {
    if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) emit('select')
  }
</script>

<style scoped>
  .method-catalog h2 {
    font-size: 1.2rem;
    letter-spacing: -0.035em;
    margin: 0 0 1rem;
  }
  .method-catalog h3 {
    font-size: 0.8rem;
    margin: 1.3rem 0 0.35rem;
    color: var(--muted);
  }
  .method-catalog ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .method-catalog li a {
    display: block;
    padding: 0.38rem 0.65rem;
    border-inline-start: 3px solid transparent;
    border-radius: 0 0.35rem 0.35rem 0;
    font: 0.82rem/1.5 var(--mono);
    overflow-wrap: anywhere;
  }
  .method-catalog li a:hover {
    background: var(--surface);
  }
  .method-catalog li a[aria-current='page'] {
    border-color: var(--selected-line);
    background: var(--collection-bg);
    color: var(--ink);
    font-weight: 700;
  }
  .menu-search,
  .menu-group {
    width: 100%;
    border: 1px solid var(--line);
    border-radius: 0.45rem;
    background: var(--surface);
    color: var(--muted);
    padding: 0.45rem 0.6rem;
    font: inherit;
    font-size: 0.84rem;
  }
  .menu-search {
    gap: 0.45rem;
  }
  .menu-search:focus-within,
  .menu-group:focus-visible {
    outline: 2px solid var(--focus);
    outline-offset: 2px;
  }
  .menu-search input {
    background: transparent;
    color: var(--ink);
    width: 100%;
    min-width: 0;
    border: 0;
    padding: 0;
    outline: none;
  }
  .menu-group {
    margin-top: 0.5rem;
  }
</style>
