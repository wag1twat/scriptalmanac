<template>
  <IconField>
    <InputIcon
      aria-hidden="true"
      class="pi pi-search"
    />
    <InputText
      @update:model-value="emit('search', $event ?? '')"
      :aria-label="label"
      :model-value="query"
      :placeholder="placeholder"
      v-bind="$attrs"
      size="small"
      type="search"
      fluid
    />
  </IconField>
</template>
<script setup lang="ts">
  defineOptions({ inheritAttrs: false })
  defineProps<{ query: string; label: string; placeholder: string }>()
  const emit = defineEmits<{ search: [value: string] }>()
</script>
