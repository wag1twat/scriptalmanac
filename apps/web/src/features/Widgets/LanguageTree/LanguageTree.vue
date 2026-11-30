<template>
  <div class="language-tree">
    <RouterLink
      v-if="!inPage"
      @click="select"
      :to="{ name: 'language' }"
      class="browse"
      >{{ t('browse') }}</RouterLink
    >
    <div
      v-if="isPending"
      role="status"
    >
      <span class="sr-only">{{ t('loading') }}</span
      ><Skeleton height="3rem" />
    </div>
    <div
      v-else-if="isError"
      role="alert"
    >
      {{ t('error') }} <Button @click="refetch()">{{ t('retry') }}</Button>
    </div>
    <ul v-else>
      <li
        v-for="[group, chapters] in groups"
        :key="group"
      >
        <details :open="preferences[group] ?? chapters.some((chapter) => chapter.slug === route.params.slug)">
          <summary @click.prevent="toggle(group, $event)">{{ group }}</summary>
          <ul class="children">
            <li
              v-for="chapter in chapters"
              :key="chapter.slug"
            >
              <div class="chapter">
                <RouterLink
                  @click="select"
                  :to="{ name: 'article', params: { slug: chapter.slug } }"
                  >{{ chapter.title }}</RouterLink
                >
                <Button
                  v-if="chapter.headings?.length"
                  @click="setOpen(chapter.slug, !isOpen(chapter.slug))"
                  :aria-controls="treeId + chapter.slug"
                  :aria-expanded="isOpen(chapter.slug)"
                  :aria-label="t('children') + ' · ' + chapter.title"
                  type="button"
                  unstyled
                >
                  <i
                    :class="isOpen(chapter.slug) ? 'pi pi-chevron-down' : 'pi pi-chevron-right'"
                    aria-hidden="true"
                  />
                </Button>
              </div>
              <ul
                v-if="chapter.headings?.length"
                v-show="isOpen(chapter.slug)"
                class="children"
                :id="treeId + chapter.slug"
              >
                <li
                  v-for="heading in isOpen(chapter.slug) ? chapter.headings : []"
                  :key="heading.clause"
                >
                  <RouterLink
                    v-slot="{ href, navigate }"
                    :to="{ name: 'article', params: { slug: chapter.slug }, hash: '#clause-' + heading.clause }"
                    custom
                  >
                    <a
                      @click="goToSection($event, navigate)"
                      :aria-current="isCurrent(chapter.slug, heading.clause) ? 'location' : undefined"
                      :href="href"
                      >{{ heading.title }}</a
                    >
                  </RouterLink>
                </li>
              </ul>
            </li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</template>
<script setup lang="ts">
  import { useLocalStorage } from '@vueuse/core'
  import { computed, useId } from 'vue'
  import { useRoute } from 'vue-router'
  import { useCatalog } from '@infrastructure/repositories/articles/composables'
  import { useTranslation } from '@process/i18next/useTranslation'
  import type { ArticleSummary } from '@scriptalmanac/contracts'
  defineProps<{ inPage?: boolean }>()
  const emit = defineEmits<{ select: [] }>()
  const { t } = useTranslation('features_widgets_language_tree')
  const route = useRoute()
  const treeId = useId()
  const { data, isPending, isError, refetch } = useCatalog()
  const preferences = useLocalStorage<Record<string, boolean>>('almanac:language-tree', {}, { initOnMounted: true })
  const groups = computed(() => {
    const groups = new Map<string, ArticleSummary[]>()
    for (const chapter of data.value ?? []) {
      if (chapter.kind !== 'chapter') continue
      const group = groups.get(chapter.group)
      if (group) group.push(chapter)
      else groups.set(chapter.group, [chapter])
    }
    return groups
  })
  function goToSection(event: MouseEvent, navigate: (event: MouseEvent) => Promise<unknown>) {
    select(event)
    void navigate(event)
  }
  function select(event: MouseEvent) {
    if (!event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && event.button === 0) emit('select')
  }
  function isOpen(slug: string) {
    return preferences.value[slug] ?? route.params.slug === slug
  }
  function isCurrent(slug: string, clause: string) {
    const hash = '#clause-' + clause
    return route.params.slug === slug && (route.hash === hash || route.hash.startsWith(hash + '.'))
  }
  function setOpen(key: string, open: boolean) {
    preferences.value = { ...preferences.value, [key]: open }
  }
  function toggle(group: string, event: MouseEvent) {
    const details = (event.currentTarget as HTMLElement).closest('details')
    if (details) setOpen(group, !details.open)
  }
</script>
<style scoped>
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .children {
    border-inline-start: 1px solid var(--line);
    padding-inline-start: 0.6rem;
    margin: 0.2rem 0 0.5rem 0.3rem;
  }
  summary,
  a {
    cursor: pointer;
    padding: 0.4rem 0.35rem;
  }
  summary {
    font-weight: 600;
  }
  a {
    display: block;
    overflow-wrap: anywhere;
    border-inline-start: 3px solid transparent;
  }
  .chapter {
    display: flex;
    align-items: center;
  }
  .chapter a {
    flex: 1;
    min-width: 0;
  }
  .chapter button {
    flex: none;
    width: 2rem;
    height: 2rem;
    border: 0;
    border-radius: 0.3rem;
    background: transparent;
    color: var(--muted);
  }
  a:hover,
  summary:hover,
  button:hover {
    background: var(--surface);
  }
  a[aria-current] {
    border-color: var(--selected-line);
    background: var(--collection-bg);
    font-weight: 600;
  }
  .browse {
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
  @media (pointer: coarse) {
    a,
    summary,
    .chapter button {
      min-height: 44px;
    }
    .chapter button {
      width: 44px;
    }
  }
</style>
