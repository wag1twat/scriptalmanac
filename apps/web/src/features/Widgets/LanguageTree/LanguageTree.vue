<template>
  <div class="language-tree catalog-menu">
    <IconField v-if="!inPage">
      <InputIcon
        aria-hidden="true"
        class="pi pi-search"
      />
      <InputText
        @update:model-value="search($event ?? '')"
        :aria-label="t('search')"
        :model-value="query"
        :placeholder="t('placeholder')"
        size="small"
        type="search"
        fluid
      />
    </IconField>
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
    <p
      v-else-if="query && !groups.size"
      role="status"
    >
      {{ t('empty') }}
    </p>
    <ul v-else>
      <li
        v-for="[group, chapters] in groups"
        :key="group"
      >
        <details :open="openState(group, true)">
          <summary
            @click.prevent="toggle(group, $event)"
            class="catalog-group"
          >
            {{ group
            }}<i
              aria-hidden="true"
              class="pi pi-chevron-right"
            />
          </summary>
          <ul>
            <li
              v-for="chapter in chapters"
              :key="chapter.slug"
            >
              <div class="chapter">
                <RouterLink
                  @click="select"
                  :to="{ name: 'article', params: { slug: chapter.slug } }"
                  class="catalog-link"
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
                      class="catalog-link"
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
  import { computed, ref, useId, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useCatalog } from '@infrastructure/repositories/articles/composables'
  import { useTranslation } from '@process/i18next/useTranslation'
  import type { ArticleSummary } from '@scriptalmanac/contracts'
  const props = defineProps<{ inPage?: boolean }>()
  const emit = defineEmits<{ select: [] }>()
  const { t } = useTranslation('features_widgets_language_tree')
  const route = useRoute()
  const router = useRouter()
  const query = computed(() => (!props.inPage && typeof route.query.language === 'string' ? route.query.language : ''))
  function search(value: string) {
    void router.replace({ path: route.path, hash: route.hash, query: { ...route.query, language: value || undefined } })
  }
  const filteredPreferences = ref<Record<string, boolean>>({})
  watch(query, () => {
    filteredPreferences.value = {}
  })
  const treeId = useId()
  const { data, isPending, isError, refetch } = useCatalog()
  const preferences = useLocalStorage<Record<string, boolean>>('almanac:language-tree', {}, { initOnMounted: true })
  const groups = computed(() => {
    const groups = new Map<string, ArticleSummary[]>()
    const term = query.value.trim().toLowerCase()
    for (let chapter of data.value ?? []) {
      if (chapter.kind !== 'chapter') continue
      if (term && ![chapter.title, chapter.group, chapter.clause].some((text) => text.toLowerCase().includes(term))) {
        const headings = chapter.headings?.filter((item) =>
          (item.title + ' ' + item.clause).toLowerCase().includes(term),
        )
        if (!headings?.length) continue
        chapter = { ...chapter, headings }
      }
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
    return openState(slug, route.params.slug === slug)
  }
  function isCurrent(slug: string, clause: string) {
    const hash = '#clause-' + clause
    return route.params.slug === slug && (route.hash === hash || route.hash.startsWith(hash + '.'))
  }
  function openState(key: string, fallback: boolean) {
    return query.value.trim() ? (filteredPreferences.value[key] ?? true) : (preferences.value[key] ?? fallback)
  }
  function setOpen(key: string, open: boolean) {
    const state = query.value.trim() ? filteredPreferences : preferences
    state.value = { ...state.value, [key]: open }
  }
  function toggle(group: string, event: MouseEvent) {
    const details = (event.currentTarget as HTMLElement).closest('details')
    if (details) setOpen(group, !details.open)
  }
</script>
<style scoped>
  .children {
    border-inline-start: 1px solid var(--line);
    padding-inline-start: 0.5rem;
    margin-inline-start: 0.7rem;
  }
  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.4rem;
    cursor: pointer;
    font-weight: 700;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary i,
  .chapter i {
    font-size: 0.65rem;
    color: var(--muted);
  }
  details[open] > summary i {
    transform: rotate(90deg);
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
    background: transparent;
    color: var(--muted);
  }
  .chapter button:hover {
    background: var(--surface);
  }
  .browse {
    display: block;
    margin-top: 0.4rem;
    color: var(--muted);
    font-size: 0.8rem;
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
  @media (pointer: coarse) {
    summary,
    .chapter button {
      min-height: 44px;
    }
    .chapter button {
      width: 44px;
    }
  }
</style>
