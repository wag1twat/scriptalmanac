<template>
  <a
    class="skip"
    href="#main"
    >{{ t('skip') }}</a
  >
  <header class="topbar">
    <div class="wrap top-inner tw:flex tw:items-center">
      <RouterLink
        :aria-label="t('brand')"
        class="brand tw:flex tw:items-center"
        to="/"
        ><span class="js-mark">{{ t('mark') }}</span
        >{{ t('brand') }}</RouterLink
      >
      <nav
        :aria-label="t('contents')"
        class="top-nav"
      >
        <RouterLink
          class="nav-current"
          to="/"
          ><i
            aria-hidden="true"
            class="pi pi-book"
          />{{ t('catalog') }}</RouterLink
        ><a
          :href="spec"
          rel="noreferrer"
          target="_blank"
          >{{ t('standard')
          }}<i
            aria-hidden="true"
            class="pi pi-arrow-up-right"
        /></a>
      </nav>
      <button
        @click="search"
        :aria-label="t('search')"
        class="top-search tw:flex tw:items-center"
      >
        <i
          aria-hidden="true"
          class="pi pi-search"
        /><span>{{ t('search') }}</span
        ><kbd>⌘ K</kbd>
      </button>
    </div>
  </header>
  <main
    class="wrap"
    tabindex="-1"
    id="main"
  >
    <RouterView />
  </main>
  <footer class="wrap">
    <span class="footer-mark">{{ t('brand') }}</span
    ><span>{{ t('footer') }}</span
    ><a :href="spec">{{ t('standardName') }}</a>
  </footer>
</template>

<script setup lang="ts">
  import { useEventListener } from '@vueuse/core'
  import { nextTick } from 'vue'
  import { useRouter } from 'vue-router'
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
  useEventListener('keydown', shortcut)
</script>
