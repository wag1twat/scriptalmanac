<script setup lang="ts">
  import { onMounted, onUnmounted, nextTick } from 'vue'
  import { useRouter } from 'vue-router'
  import { ArrowUpRight, Search, BookOpen } from 'lucide-vue-next'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { spec } from '@shared/catalog'

  const { t } = useTranslation('shared_locales_shell')
  const router = useRouter()
  async function search() {
    await router.push({ name: 'catalog', hash: '#search' })
    await nextTick()
    document.getElementById('search')?.focus()
  }
  function shortcut(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      void search()
    }
  }
  onMounted(() => window.addEventListener('keydown', shortcut))
  onUnmounted(() => window.removeEventListener('keydown', shortcut))
</script>
<template>
  <a
    class="skip"
    href="#main"
    >{{ t('skip') }}</a
  >
  <header class="topbar">
    <div class="wrap top-inner tw:flex tw:items-center">
      <RouterLink
        to="/"
        class="brand tw:flex tw:items-center"
        :aria-label="t('brand')"
        ><span class="js-mark">{{ t('mark') }}</span
        >{{ t('brand') }}</RouterLink
      >
      <nav
        :aria-label="t('contents')"
        class="top-nav"
      >
        <RouterLink
          to="/"
          class="nav-current"
          ><BookOpen :size="16" />{{ t('catalog') }}</RouterLink
        ><a
          :href="spec"
          target="_blank"
          rel="noreferrer"
          >{{ t('standard') }}<ArrowUpRight :size="14"
        /></a>
      </nav>
      <button
        class="top-search tw:flex tw:items-center"
        @click="search"
        :aria-label="t('search')"
      >
        <Search :size="16" /><span>{{ t('search') }}</span
        ><kbd>⌘ K</kbd>
      </button>
    </div>
  </header>
  <main
    id="main"
    tabindex="-1"
    class="wrap"
  >
    <RouterView />
  </main>
  <footer class="wrap">
    <span class="footer-mark">{{ t('brand') }}</span><span>{{ t('footer') }}</span
    ><a :href="spec">{{ t('standardName') }}</a>
  </footer>
</template>
