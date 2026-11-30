<template>
  <a
    class="skip"
    href="#main"
    >{{ t('skip') }}</a
  >
  <header class="topbar">
    <div class="wrap top-inner tw:flex tw:items-center">
      <RouterLink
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
        @click="openMenu()"
        :aria-expanded="compact ? menuOpen : undefined"
        :aria-label="compact ? t('menu') : undefined"
        aria-controls="reference-menu"
        aria-keyshortcuts="Control+K Meta+K"
        class="top-search tw:flex tw:items-center"
        type="button"
        unstyled
      >
        <i
          :class="compact ? 'pi pi-bars' : 'pi pi-search'"
          aria-hidden="true"
        />
        <span>{{ compact ? t('menu') : t('search') }}</span
        ><kbd v-if="!compact">{{ shortcut }}</kbd>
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
      class="reference-panel"
      id="reference-menu"
    >
      <Button
        v-if="compact"
        @click="closeMenu"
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
      <ReferenceNavigation
        @select="selectSection"
        ref="navigation"
      />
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
  import { useTranslation } from '@process/i18next/useTranslation'
  import ReferenceNavigation from '@process/navigation/ReferenceNavigation.vue'
  import { spec } from '@shared/catalog'

  const { t } = useTranslation('shared_locales_shell')
  const compact = useMediaQuery('(max-width: 800px)', { ssrWidth: 1280 })
  const navigation = useTemplateRef('navigation')
  const panel = useTemplateRef<HTMLElement>('panel')
  const menuOpen = ref(false)
  const shortcut = ref('Ctrl K')
  const route = useRoute()

  function openMenu(focusSearch = false) {
    if (panel.value instanceof HTMLDialogElement && !panel.value.open) {
      panel.value.showModal()
      menuOpen.value = true
    }
    if (!compact.value || focusSearch) navigation.value?.focusMethodSearch()
    else navigation.value?.revealCurrentLink()
  }
  function closeMenu() {
    if (panel.value instanceof HTMLDialogElement && panel.value.open) panel.value.close()
    menuOpen.value = false
  }
  function selectSection() {
    if (menuOpen.value) {
      closeMenu()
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
      closeMenu()
  }
  watch(compact, closeMenu)
  watch(
    () => route.path,
    () => {
      closeMenu()
      document.getElementById('main')?.focus({ preventScroll: true })
    },
    { flush: 'post' },
  )
  onMounted(async () => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.value = '⌘ K'
    await nextTick()
    if (route.hash === '#search') openMenu(true)
  })
  useEventListener('keydown', (event: KeyboardEvent) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      openMenu(true)
    }
  })
</script>
