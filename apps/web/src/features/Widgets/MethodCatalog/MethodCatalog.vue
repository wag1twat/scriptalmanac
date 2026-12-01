<template>
  <CatalogTree
    @clear="search('')"
    @retry="refetch()"
    @select="emit('select')"
    :empty-label="t('empty')"
    :error="isError"
    :error-label="t('error')"
    :groups="sections"
    :loading-label="t('loading')"
    :pending="isPending"
    :query="query"
    :reset-label="t('reset')"
    :retry-label="t('retry')"
    class="method-catalog"
    storage-key="almanac:method-tree"
  >
    <CatalogSearch
      @search="search"
      :label="t('search')"
      :placeholder="t('placeholder')"
      :query="query"
      data-testid="catalog-search"
      id="search"
    />
  </CatalogTree>
</template>
<script setup lang="ts">
  import { useTranslation } from '@process/i18next/useTranslation'
  import CatalogSearch from '@shared/ui/CatalogSearch.vue'
  import CatalogTree from '@shared/ui/CatalogTree.vue'
  import { useCatalogFilters } from './model/useCatalogFilters'
  const { t } = useTranslation('features_widgets_method_catalog')
  const { isPending, isError, refetch, query, sections, search } = useCatalogFilters()
  const emit = defineEmits<{ select: [] }>()
</script>
