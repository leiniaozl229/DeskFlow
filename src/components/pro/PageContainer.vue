<script setup lang="ts">
/** 统一页面外壳：标题 + 副标题 + 右上操作区，内容走滚动区。 */
defineProps<{ title?: string; subtitle?: string }>()
</script>

<template>
  <div class="content scroll-thin">
    <div v-if="title || $slots.actions" class="page-head">
      <div>
        <div v-if="title" class="page-title">{{ title }}</div>
        <div v-if="subtitle" class="page-sub">{{ subtitle }}</div>
        <slot name="subtitle" />
      </div>
      <div v-if="$slots.actions" class="head-actions">
        <slot name="actions" />
      </div>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.content {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-6);
  height: 100%;
}
</style>
