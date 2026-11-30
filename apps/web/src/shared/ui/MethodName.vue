<template>
  <template
    v-for="(part, index) in name.split('.')"
    :key="index"
    ><wbr v-if="index" /><span class="method-part">{{ index ? '.' + part : part }}</span></template
  >
</template>

<script setup lang="ts">
  defineProps<{ name: string }>()
</script>

<style scoped>
  .method-part {
    white-space: nowrap;
  }
</style>
