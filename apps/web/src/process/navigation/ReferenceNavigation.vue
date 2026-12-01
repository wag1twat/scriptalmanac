<template>
  <nav
    ref="nav"
    :aria-label="t('sections')"
    class="reference-nav"
  >
    <ul>
      <li
        v-for="section in navigationSections"
        :key="section.label"
      >
        <RouterLink
          v-if="'to' in section"
          @click="followLink"
          :to="section.to"
          class="nav-item"
        >
          <i
            :class="section.icon"
            aria-hidden="true"
            class="pi"
          />
          {{ t(section.label) }}
        </RouterLink>
        <details
          v-else
          :open="preferences[section.label] ?? section.openOn(route, currentKind)"
        >
          <summary
            @click.prevent="toggleSection(section.label, $event)"
            class="nav-item"
          >
            <i
              :class="section.icon"
              aria-hidden="true"
              class="pi"
            />
            {{ t(section.label) }}
            <i
              aria-hidden="true"
              class="nav-chevron pi pi-chevron-right"
            />
          </summary>
          <div class="nav-children">
            <component
              :is="section.content"
              @select="emit('select')"
            />
          </div>
        </details>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
  import { useLocalStorage } from '@vueuse/core'
  import { computed, nextTick, onMounted, useTemplateRef, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { useCatalog } from '@infrastructure/repositories/articles/composables'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { navigationSections } from './sections'
  const { t } = useTranslation('shared_locales_shell')
  const route = useRoute()
  const catalog = useCatalog()
  const currentKind = computed(() => catalog.data.value?.find((entry) => entry.slug === route.params.slug)?.kind)
  const emit = defineEmits<{ select: [] }>()
  const preferences = useLocalStorage<Record<string, boolean>>('almanac:menu-sections', {}, { initOnMounted: true })
  const nav = useTemplateRef<HTMLElement>('nav')
  async function revealCurrentLink() {
    await nextTick()
    await document.fonts.ready
    const panel = nav.value?.closest<HTMLElement>('.reference-panel')
    if (!panel || !panel.clientHeight) return
    const current =
      nav.value?.querySelector<HTMLElement>('[aria-current="location"]') ??
      nav.value?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!current?.getClientRects().length) return
    const item = current.getBoundingClientRect()
    const bounds = panel.getBoundingClientRect()
    if (item.top < bounds.top + 8) panel.scrollTop += item.top - bounds.top - 8
    else if (item.bottom > bounds.bottom - 8) panel.scrollTop += item.bottom - bounds.bottom + 8
  }
  onMounted(revealCurrentLink)
  watch(
    [() => route.path, () => (route.hash.startsWith('#clause-') ? route.hash : ''), () => catalog.data.value],
    revealCurrentLink,
    { flush: 'post' },
  )
  function toggleSection(label: string, event: MouseEvent) {
    const details = (event.currentTarget as HTMLElement).closest('details')
    if (details) preferences.value = { ...preferences.value, [label]: !details.open }
  }
  function followLink(event: MouseEvent) {
    if (!event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) emit('select')
  }
  async function focusMethodSearch() {
    preferences.value = { ...preferences.value, methods: true }
    await nextTick()
    document.getElementById('search')?.focus()
  }
  defineExpose({ focusMethodSearch, revealCurrentLink })
</script>

<style scoped>
  ul {
    display: grid;
    gap: 0.25rem;
    padding: 0;
    margin: 0;
    list-style: none;
  }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.55rem 0.65rem;
    border-inline-start: 3px solid transparent;
    border-radius: 0 0.35rem 0.35rem 0;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
  }
  .nav-item::-webkit-details-marker {
    display: none;
  }
  .nav-item:hover {
    background: var(--surface);
  }
  .nav-item:focus-visible {
    outline: 2px solid var(--focus);
    outline-offset: 1px;
  }
  .nav-item[aria-current='page'] {
    border-color: var(--selected-line);
    background: var(--collection-bg);
  }
  .nav-chevron {
    font-size: 0.75rem;
    margin-inline-start: auto;
  }
  details[open] > summary .nav-chevron {
    transform: rotate(90deg);
  }
  .nav-children {
    margin: 0.4rem 0 0.5rem 0.8rem;
    padding: 0.25rem 0 0.25rem 0.75rem;
    border-inline-start: 1px solid var(--line);
  }
  @media (max-width: 360px) {
    .nav-children {
      margin-inline-start: 0;
      padding-inline-start: 0.25rem;
    }
  }
  @media (max-width: 800px) {
    .reference-nav > ul > li:first-child > .nav-item,
    .reference-nav > ul > li:first-child > details > summary {
      margin-inline-end: 2rem;
    }
  }
</style>
