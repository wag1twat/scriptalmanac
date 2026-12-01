<template>
  <div class="catalog-menu">
    <slot />
    <div
      v-if="pending"
      class="menu-loading"
      role="status"
    >
      <span class="sr-only">{{ loadingLabel }}</span>
      <Skeleton
        v-for="width in ['48%', '90%', '78%', '85%']"
        :key="width"
        :width="width"
      />
    </div>
    <div
      v-else-if="error"
      role="alert"
    >
      {{ errorLabel }}
      <Button
        @click="emit('retry')"
        severity="secondary"
        size="small"
        type="button"
      >
        {{ retryLabel }}
      </Button>
    </div>
    <div
      v-else-if="!groups.length"
      role="status"
    >
      <p>{{ emptyLabel }}</p>
      <Button
        v-if="query"
        @click="emit('clear')"
        severity="secondary"
        size="small"
        type="button"
        >{{ resetLabel }}</Button
      >
    </div>
    <div v-else>
      <section
        v-for="({ name: group, items }, groupIndex) in groups"
        :key="group"
      >
        <h3 class="catalog-group">
          <Button
            @click="setOpen(group, !openState(group, true))"
            :aria-controls="treeId + groupIndex"
            :aria-expanded="openState(group, true)"
            class="group-toggle"
            type="button"
            unstyled
          >
            {{ group
            }}<i
              aria-hidden="true"
              class="pi pi-chevron-right"
            />
          </Button>
        </h3>
        <ul
          v-show="openState(group, true)"
          :id="treeId + groupIndex"
        >
          <li
            v-for="item in items"
            :key="item.slug"
          >
            <div class="item">
              <RouterLink
                @click="select"
                :aria-current-value="
                  item.headings?.some((heading) => isCurrent(item.slug, heading.clause)) && isOpen(item.slug)
                    ? 'false'
                    : 'page'
                "
                :data-testid="item.kind === 'chapter' ? undefined : 'catalog-method'"
                :title="item.summary"
                :to="{ name: 'article', params: { slug: item.slug } }"
                class="catalog-link"
                ><template v-if="item.kind === 'chapter'">{{ item.title }}</template
                ><MethodName
                  v-else
                  :name="item.title"
              /></RouterLink>
              <Button
                v-if="item.headings?.length"
                @click="setOpen(item.slug, !isOpen(item.slug))"
                :aria-controls="treeId + item.slug"
                :aria-expanded="isOpen(item.slug)"
                :aria-label="childrenLabel + ' · ' + item.title"
                type="button"
                unstyled
              >
                <i
                  :class="isOpen(item.slug) ? 'pi pi-chevron-down' : 'pi pi-chevron-right'"
                  aria-hidden="true"
                />
              </Button>
            </div>
            <ul
              v-if="item.headings?.length"
              v-show="isOpen(item.slug)"
              class="children"
              :id="treeId + item.slug"
            >
              <li
                v-for="heading in isOpen(item.slug) ? item.headings : []"
                :key="heading.clause"
              >
                <RouterLink
                  v-slot="{ href, navigate }"
                  :to="{ name: 'article', params: { slug: item.slug }, hash: '#clause-' + heading.clause }"
                  custom
                >
                  <a
                    @click="goToSection($event, navigate)"
                    :aria-current="isCurrent(item.slug, heading.clause) ? 'location' : undefined"
                    :href="href"
                    class="catalog-link"
                    >{{ heading.title }}</a
                  >
                </RouterLink>
              </li>
            </ul>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { useLocalStorage } from '@vueuse/core'
  import { ref, useId, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import MethodName from './MethodName.vue'
  import type { ArticleSummary } from '@scriptalmanac/contracts'
  const props = defineProps<{
    groups: { name: string; items: ArticleSummary[] }[]
    storageKey: string
    query: string
    pending: boolean
    error: boolean
    loadingLabel: string
    errorLabel: string
    retryLabel: string
    emptyLabel: string
    resetLabel: string
    childrenLabel?: string
  }>()
  const emit = defineEmits<{ select: []; retry: []; clear: [] }>()
  const route = useRoute()
  const preferences = useLocalStorage<Record<string, boolean>>(props.storageKey, {}, { initOnMounted: true })
  const filteredPreferences = ref<Record<string, boolean>>({})
  watch(
    () => props.query,
    () => {
      filteredPreferences.value = {}
    },
  )
  const treeId = useId()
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
    return props.query.trim() ? (filteredPreferences.value[key] ?? true) : (preferences.value[key] ?? fallback)
  }
  function setOpen(key: string, open: boolean) {
    const state = props.query.trim() ? filteredPreferences : preferences
    state.value = { ...state.value, [key]: open }
  }
</script>
<style scoped>
  ul.children {
    border-inline-start: 1px solid var(--line);
    padding-inline-start: 0.5rem;
    margin-inline-start: 0.7rem;
  }
  .menu-loading {
    display: grid;
    gap: 0.8rem;
    margin-block-start: 0.5rem;
  }
  .group-toggle {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 0.4rem;
    color: inherit;
    font: inherit;
    text-align: start;
    padding: 0;
    background: transparent;
    border: 0;
    cursor: pointer;
  }
  .group-toggle i,
  .item i {
    font-size: 0.65rem;
    color: var(--muted);
  }
  .group-toggle[aria-expanded='true'] i {
    transform: rotate(90deg);
  }
  .item {
    display: flex;
    align-items: center;
  }
  .item a {
    flex: 1;
    min-width: 0;
  }
  .item button {
    flex: none;
    width: 2rem;
    align-self: stretch;
    border: 0;
    background: transparent;
    color: var(--muted);
  }
  .item button:hover {
    background: var(--surface);
  }
  @media (pointer: coarse) {
    .group-toggle,
    .item button {
      min-height: 44px;
    }
    .item button {
      width: 44px;
    }
  }
</style>
