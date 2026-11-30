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
    aria-labelledby="about-title"
    class="about"
  >
    <h2 id="about-title">{{ t('about') }}</h2>
    <h3>{{ t('problemTitle') }}</h3>
    <p>{{ t('aboutProblem') }}</p>
    <h3>{{ t('solutionTitle') }}</h3>
    <p>
      {{ t('aboutMethod') }}
      <a href="https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.map">{{
        t('aboutSource')
      }}</a>
    </p>
    <ul>
      <li>
        <RouterLink to="/articles/array-filter#behavior">{{ t('filterQuestion') }}</RouterLink>
        {{ t('filterAnswer') }}
      </li>
      <li>
        <RouterLink to="/articles/map-get#behavior">{{ t('mapKeyQuestion') }}</RouterLink>
        {{ t('mapKeyAnswer') }}
      </li>
    </ul>
    <p>{{ t('aboutTerms') }}</p>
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
