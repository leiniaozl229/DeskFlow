<script setup lang="ts">
/** 色板色块：展示 token 名 + 实时解析值（随主题刷新）。仅用于设计系统预览页。 */
import { computed } from 'vue'
import { cssVar } from '@/plugins/echarts'
import { useAppStore } from '@/stores/app'

const props = defineProps<{ token: string; label?: string; border?: boolean }>()
const app = useAppStore()
const value = computed(() => {
  void app.theme // 主题切换时重算
  return cssVar(props.token)
})
</script>

<template>
  <div class="swatch">
    <div class="swatch-chip" :class="{ bordered: border }" :style="{ background: `var(${token})` }" />
    <div class="swatch-meta">
      <div v-if="label" class="swatch-label">{{ label }}</div>
      <code class="swatch-token">{{ token }}</code>
      <div class="swatch-val">{{ value }}</div>
    </div>
  </div>
</template>

<style scoped>
.swatch {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.swatch-chip {
  height: 56px;
  border-radius: var(--radius-md);
  box-shadow: inset 0 0 0 1px rgba(27, 35, 51, 0.05);
}
.swatch-chip.bordered {
  box-shadow: inset 0 0 0 1px var(--border);
}
.swatch-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.swatch-label {
  font: var(--fw-semibold) var(--fs-secondary) / 1.3 var(--font-sans);
  color: var(--text-primary);
}
.swatch-token {
  font: var(--fw-medium) 11px / 1.3 var(--font-num);
  color: var(--text-secondary);
}
.swatch-val {
  font: 11px / 1.3 var(--font-num);
  color: var(--text-placeholder);
  text-transform: uppercase;
}
</style>
