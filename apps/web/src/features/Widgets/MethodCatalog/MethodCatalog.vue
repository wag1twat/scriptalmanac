<template>
  <nav
    aria-labelledby="method-menu-title"
    class="method-catalog"
  >
    <h2 id="method-menu-title">{{ t('library') }}</h2>
    <IconField class="menu-search">
      <InputIcon
        aria-hidden="true"
        class="pi pi-search"
      />
      <InputText
        @update:model-value="filter('q', $event ?? '')"
        :aria-label="t('search')"
        :model-value="query"
        :placeholder="t('placeholder')"
        data-testid="catalog-search"
        size="small"
        type="search"
        id="search"
        fluid
      />
    </IconField>
    <div
      v-if="isPending"
      class="menu-loading"
      role="status"
    >
      <span class="sr-only">{{ t('loading') }}</span>
      <Skeleton height="2.25rem" />
      <Skeleton
        v-for="width in ['48%', '90%', '78%', '85%']"
        :key="width"
        :width="width"
      />
    </div>
    <div
      v-else-if="isError"
      role="alert"
    >
      {{ t('error') }}
      <Button
        @click="refetch()"
        severity="secondary"
        size="small"
        type="button"
      >
        {{ t('retry') }}
      </Button>
    </div>
    <template v-else>
      <Select
        @update:model-value="filter('group', $event)"
        :aria-label="t('group')"
        :model-value="group"
        :options="groupOptions"
        append-to="self"
        class="menu-group"
        option-label="label"
        option-value="value"
        size="small"
        fluid
      />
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
        <Button
          @click="reset"
          severity="secondary"
          size="small"
          type="button"
        >
          {{ t('reset') }}
        </Button>
      </div>
    </template>
  </nav>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { useCatalogFilters } from './model/useCatalogFilters'
  const { t } = useTranslation('features_widgets_method_catalog')
  const { isPending, isError, refetch, group, query, groups, sections, filter, reset } = useCatalogFilters()
  const groupOptions = computed(() => [
    { label: t('all'), value: '' },
    ...groups.value.map((name) => ({ label: name, value: name })),
  ])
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
  .menu-group,
  .menu-loading {
    margin-block-start: 0.5rem;
  }
  .menu-loading {
    display: grid;
    gap: 0.8rem;
  }
</style>
