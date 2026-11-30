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
        <a
          :href="spec"
          rel="noreferrer"
          target="_blank"
          >{{ t('standard')
          }}<i
            aria-hidden="true"
            class="pi pi-arrow-up-right"
        /></a>
      </nav>
      <Button
        @click="openCatalog()"
        :aria-expanded="compact ? menuOpen : undefined"
        :aria-label="compact ? t('menu') : t('search')"
        aria-controls="method-menu"
        class="top-search tw:flex tw:items-center"
        type="button"
        unstyled
      >
        <i
          :class="compact ? 'pi pi-bars' : 'pi pi-search'"
          aria-hidden="true"
        />
        <span>{{ compact ? t('menu') : t('search') }}</span
        ><kbd v-if="!compact">⌘ K</kbd>
      </Button>
    </div>
  </header>
  <div class="wrap docs-layout tw:grid">
    <component
      :is="compact ? 'dialog' : 'aside'"
      @click="dismissBackdrop"
      @close="menuOpen = false"
      ref="panel"
      :aria-label="compact ? t('menu') : undefined"
      class="method-panel"
      id="method-menu"
    >
      <Button
        v-if="compact"
        @click="closeCatalog"
        :aria-label="t('close')"
        class="menu-close"
        type="button"
        unstyled
      >
        <i
          aria-hidden="true"
          class="pi pi-times"
        />
      </Button>
      <nav
        :aria-label="t('sections')"
        class="section-nav"
      >
        <RouterLink
          @click="selectSection"
          to="/environments"
        >
          <i
            aria-hidden="true"
            class="pi pi-desktop"
          />
          {{ t('environments') }}
        </RouterLink>
      </nav>
      <MethodCatalog @select="selectSection" />
    </component>
    <main
      tabindex="-1"
      id="main"
    >
      <RouterView />
    </main>
  </div>
  <footer class="wrap">
    <span class="footer-mark">{{ t('brand') }}</span
    ><span>{{ t('footer') }}</span
    ><a :href="spec">{{ t('standardName') }}</a>
  </footer>
</template>

<script setup lang="ts">
  import { useEventListener, useMediaQuery } from '@vueuse/core'
  import { nextTick, onMounted, ref, useTemplateRef, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { MethodCatalog } from '@features/Widgets/MethodCatalog'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { spec } from '@shared/catalog'

  const { t } = useTranslation('shared_locales_shell')
  const compact = useMediaQuery('(max-width: 800px)', { ssrWidth: 1280 })
  const panel = useTemplateRef<HTMLElement>('panel')
  const menuOpen = ref(false)
  const route = useRoute()

  function openCatalog(focusSearch = false) {
    if (panel.value instanceof HTMLDialogElement && !panel.value.open) {
      panel.value.showModal()
      menuOpen.value = true
    }
    if (!compact.value || focusSearch) document.getElementById('search')?.focus()
  }
  function closeCatalog() {
    if (panel.value instanceof HTMLDialogElement && panel.value.open) panel.value.close()
    menuOpen.value = false
  }
  function selectSection() {
    if (menuOpen.value) {
      closeCatalog()
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }
  function dismissBackdrop(event: MouseEvent) {
    if (!menuOpen.value || event.target !== panel.value || !panel.value) return
    const rect = panel.value.getBoundingClientRect()
    if (
      event.clientX < rect.left ||
      event.clientX >= rect.right ||
      event.clientY < rect.top ||
      event.clientY >= rect.bottom
    )
      closeCatalog()
  }
  watch(compact, closeCatalog)
  watch(() => route.path, closeCatalog)
  onMounted(async () => {
    await nextTick()
    if (route.hash === '#search') openCatalog(true)
  })
  useEventListener('keydown', (event: KeyboardEvent) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      openCatalog(true)
    }
  })
</script>
