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
</template>

<script setup lang="ts">
  import { onMounted } from 'vue'
  import { useTranslation } from '@process/i18next/useTranslation'
  const { t } = useTranslation('pages_catalog')
  onMounted(() => {
    document.title = t('intro') + ' JavaScript — Script Almanac'
  })
</script>

<style scoped src="./Catalog.css"></style>
