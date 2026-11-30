<template>
  <section class="article-shell">
    <h1>{{ t('title') }}</h1>
    <RouterLink to="/">{{ t('home') }}</RouterLink>
  </section>
</template>

<script setup lang="ts">
  import { useTranslation } from '@process/i18next/useTranslation'
  const { t } = useTranslation('pages_missing')
</script>
