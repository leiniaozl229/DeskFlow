<script setup lang="ts">
/**
 * 统一图标组件 —— 唯一图标源：Lucide（描边，stroke-width 1.8）。
 * 用 kebab 名字（与设计系统一致）：<DsIcon name="message-circle" />
 * 不手写 SVG、不用 emoji 当功能图标。见 docs/design-guidelines.md §8。
 */
import { computed } from 'vue'
import * as lucide from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{ name: string; size?: number; strokeWidth?: number }>(),
  { size: 18, strokeWidth: 1.8 },
)

const pascal = computed(() =>
  props.name
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(''),
)

// lucide-vue-next 以 PascalCase 导出每个图标组件
const comp = computed(
  () =>
    (lucide as unknown as Record<string, unknown>)[pascal.value] ||
    (lucide as unknown as Record<string, unknown>).Circle,
)
</script>

<template>
  <component
    :is="comp"
    class="ds-icon"
    :size="size"
    :stroke-width="strokeWidth"
    :absolute-stroke-width="true"
  />
</template>

<style scoped>
.ds-icon {
  display: inline-block;
  vertical-align: middle;
  flex-shrink: 0;
}
</style>
