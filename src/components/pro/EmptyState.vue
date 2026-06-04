<script setup lang="ts">
/** 统一空态：弱化图标 + 引导文案 + 可选操作。全产品复用。 */
import DsIcon from '@/components/base/DsIcon.vue'

withDefaults(
  defineProps<{ icon?: string; title?: string; desc?: string }>(),
  { icon: 'inbox', title: '暂无数据' },
)
</script>

<template>
  <div class="empty-state">
    <div class="empty-glyph"><DsIcon :name="icon" :size="30" /></div>
    <div class="empty-title">{{ title }}</div>
    <div v-if="desc" class="empty-desc">{{ desc }}</div>
    <div v-if="$slots.default" class="empty-action"><slot /></div>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-12) var(--space-6);
  text-align: center;
}
.empty-glyph {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-lg);
  background: var(--bg-subtle);
  color: var(--text-placeholder);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-4);
}
.empty-title {
  font: var(--fw-semibold) var(--fs-body-lg) / 1.4 var(--font-sans);
  color: var(--text-primary);
}
.empty-desc {
  margin-top: var(--space-2);
  font: var(--fw-regular) var(--fs-secondary) / 1.5 var(--font-sans);
  color: var(--text-secondary);
  max-width: 320px;
}
.empty-action {
  margin-top: var(--space-5);
}
</style>
