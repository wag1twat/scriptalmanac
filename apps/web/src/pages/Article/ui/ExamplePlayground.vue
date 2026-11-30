<template>
  <div class="codebox">
    <div class="codebar">
      <span
        ><i
          aria-hidden="true"
          class="pi pi-code"
        />{{ t('language') }}</span
      >
      <div class="actions">
        <Button
          v-if="!editing"
          @click="edit"
          unstyled
          >{{ t('edit') }}</Button
        >
        <Button
          v-if="editing || output !== undefined"
          @click="reset"
          unstyled
          >{{ t('reset') }}</Button
        >
        <Button
          @click="copy"
          unstyled
          >{{ copyState || t('copy') }}</Button
        >
        <Button
          @click="running ? cancel() : run(draft)"
          class="run"
          unstyled
        >
          {{ running ? t('stop') : t('run') }}
        </Button>
      </div>
    </div>
    <Textarea
      v-if="editing"
      v-model="draft"
      :aria-label="t('editor')"
      :maxlength="maxSourceLength"
      :rows="Math.min(20, Math.max(5, draft.split('\n').length + 1))"
      :spellcheck="false"
      autocapitalize="off"
      class="editor"
      :id="editorId"
      unstyled
    />
    <pre
      v-else
      :aria-label="t('editor')"
      role="region"
      tabindex="0"
    ><code>{{ example.code }}</code></pre>
    <div class="output">
      <span
        ><i
          aria-hidden="true"
          class="pi pi-chevron-right"
        />{{ t('result') }}</span
      >
      <pre
        :aria-label="t('result')"
        aria-live="polite"
        data-testid="example-output"
        role="region"
        tabindex="0"
        >{{ output ?? (draft === example.code ? example.output : t('changed')) }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, onDeactivated, ref, useId, watch } from 'vue'
  import { useTranslation } from '@process/i18next/useTranslation'
  import { maxSourceLength } from '../model/exampleExecution'
  import { useExampleRunner } from '../model/useExampleRunner'
  import type { Article } from '@scriptalmanac/contracts'

  const props = defineProps<{ example: Article['examples'][number] }>()
  const { t } = useTranslation('pages_article')
  const draft = ref(props.example.code)
  const editing = ref(false)
  const copyState = ref('')
  const editorId = useId()
  const { run, running, cancel, output, stop } = useExampleRunner()

  watch(draft, () => {
    stop()
    output.value = undefined
    copyState.value = ''
  })
  onDeactivated(() => {
    if (running.value) cancel()
  })
  async function edit() {
    editing.value = true
    await nextTick()
    document.getElementById(editorId)?.focus()
  }
  function reset() {
    stop()
    draft.value = props.example.code
    output.value = undefined
    copyState.value = ''
    editing.value = false
  }
  async function copy() {
    const text = draft.value
    try {
      await navigator.clipboard.writeText(text)
      if (text === draft.value) copyState.value = t('copied')
    } catch {
      if (text === draft.value) copyState.value = t('copyError')
    }
  }
</script>

<style scoped>
  .codebox {
    overflow: hidden;
    border-radius: 12px;
    background: var(--code-bg);
    color: var(--code-fg);
  }
  .codebar,
  .actions,
  .codebar span,
  .output > span {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 13px;
  }
  .codebar {
    justify-content: space-between;
    border-bottom: 1px solid var(--code-line);
    padding: 10px 15px;
  }
  .actions button {
    background: transparent;
    border: 0;
    color: var(--code-action);
    padding: 5px 8px;
  }
  .actions .run {
    background: var(--yellow);
    color: var(--ink);
    border-radius: 5px;
  }
  pre,
  .editor {
    overflow: auto;
    font: 15px/1.7 var(--mono);
    margin: 0;
    padding: 16px 20px;
  }
  .editor {
    display: block;
    width: 100%;
    resize: vertical;
    color: inherit;
    background: inherit;
    border: none;
  }
  .editor:focus-visible {
    outline: 2px solid var(--yellow);
    outline-offset: -2px;
  }
  .output {
    border-top: 1px solid var(--code-line);
    padding: 12px 20px;
    color: var(--code-output);
  }
  .output pre {
    padding: 5px 0;
    max-height: 20rem;
  }
</style>
