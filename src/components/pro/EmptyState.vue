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
  padding: 56px 24px;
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
  margin-bottom: 16px;
}
.empty-title {
  font: var(--fw-semibold) var(--fs-body-lg) / 1.4 var(--font-sans);
  color: var(--text-primary);
}
.empty-desc {
  margin-top: 6px;
  font: var(--fw-regular) var(--fs-secondary) / 1.5 var(--font-sans);
  color: var(--text-secondary);
  max-width: 320px;
}
.empty-action {
  margin-top: 18px;
}
</style>
