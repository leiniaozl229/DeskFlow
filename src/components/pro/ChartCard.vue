<script setup lang="ts">
/** 图表容器：标题 + 副标题 + 右上工具区 + 图表插槽。看板/工作台统一外观。 */
defineProps<{ title?: string; subtitle?: string }>()
</script>

<template>
  <div class="card card-pad">
    <div class="panel-head">
      <div>
        <div v-if="title" class="panel-title">{{ title }}</div>
        <div v-if="subtitle" class="page-sub" style="margin-top: var(--space-1)">{{ subtitle }}</div>
      </div>
      <div v-if="$slots.tools" class="panel-tools">
        <slot name="tools" />
      </div>
    </div>
    <slot />
  </div>
</template>
