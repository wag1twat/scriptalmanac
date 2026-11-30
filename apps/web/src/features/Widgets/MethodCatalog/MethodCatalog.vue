<template>
  <div class="method-catalog catalog-menu">
    <IconField class="menu-search">
      <InputIcon
        aria-hidden="true"
        class="pi pi-search"
      />
      <InputText
        @update:model-value="search($event ?? '')"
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
      <section
        v-for="section in sections"
        :key="section.name"
      >
        <h3 class="catalog-group">{{ section.name }}</h3>
        <ul>
          <li
            v-for="item in section.items"
            :key="item.slug"
          >
            <RouterLink
              @click="selectMethod"
              :title="item.summary"
              :to="{ name: 'article', params: { slug: item.slug } }"
              class="catalog-link"
              data-testid="catalog-method"
            >
              <MethodName :name="item.title" />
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
          @click="search('')"
          severity="secondary"
          size="small"
          type="button"
        >
          {{ t('reset') }}
        </Button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import { useTranslation } from '@process/i18next/useTranslation'
  import MethodName from '@shared/ui/MethodName.vue'
  import { useCatalogFilters } from './model/useCatalogFilters'
  const { t } = useTranslation('features_widgets_method_catalog')
  const { isPending, isError, refetch, query, sections, search } = useCatalogFilters()
  const emit = defineEmits<{ select: [] }>()
  function selectMethod(event: MouseEvent) {
    if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) emit('select')
  }
</script>

<style scoped>
  .menu-loading {
    margin-block-start: 0.5rem;
  }
  .menu-loading {
    display: grid;
    gap: 0.8rem;
  }
</style>
