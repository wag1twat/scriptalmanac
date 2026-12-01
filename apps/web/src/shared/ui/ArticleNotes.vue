<template>
  <div class="spec-note">
    <ul v-if="notes.length">
      <li
        v-for="note in notes"
        :key="note.id ?? note.title"
        :id="note.id"
      >
        <h3>{{ note.title }}</h3>
        {{ note.text }}
        <a
          v-if="note.reference"
          :href="note.reference.url"
          >{{ note.reference.label }}</a
        >
        <details
          v-if="note.entries?.length"
          :open="activeHash?.startsWith('#' + note.id + '.')"
        >
          <summary>{{ entriesLabel }} · {{ note.entries.length }}</summary>
          <ul>
            <li
              v-for="entry in note.entries"
              :key="entry.clause"
              :class="{ selected: activeHash === '#clause-' + entry.clause }"
              :id="'clause-' + entry.clause"
            >
              <a :href="entry.url">§&nbsp;{{ entry.clause }} · {{ entry.title }}</a>
              <p v-if="entry.text">{{ entry.text }}</p>
            </li>
          </ul>
        </details>
      </li>
    </ul>
    <slot />
  </div>
</template>
<script setup lang="ts">
  import type { Article, ArticleSpecNote } from '@scriptalmanac/contracts'
  type Note = ArticleSpecNote & { id?: string; entries?: NonNullable<Article['sections']>[number]['entries'] }
  defineProps<{ notes: Note[]; entriesLabel?: string; activeHash?: string }>()
</script>
<style scoped>
  .spec-note {
    max-inline-size: 82ch;
    color: var(--muted);
    font-style: italic;
  }
  .spec-note ul {
    margin: 1rem 0 0.75rem;
    padding-inline-start: 1.25rem;
  }
  .spec-note h3 {
    font: inherit;
    font-weight: 700;
    margin: 0;
  }
  .spec-note li + li {
    margin-block-start: 0.65rem;
  }
  .spec-note a,
  :slotted(a) {
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
  summary {
    cursor: pointer;
    padding-block: 0.35rem;
  }
  li p {
    margin-block: 0.25rem 0.5rem;
  }
  .selected {
    border-inline-start: 3px solid var(--selected-line);
    padding-inline-start: 0.6rem;
    background: var(--collection-bg);
  }
</style>
