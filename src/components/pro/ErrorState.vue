<script setup lang="ts">
/** 统一错误态：说明 + 重试。不甩锅、不用 emoji。 */
import DsIcon from '@/components/base/DsIcon.vue'

withDefaults(
  defineProps<{ title?: string; desc?: string }>(),
  { title: '加载失败', desc: '网络异常或服务暂时不可用，请重试。' },
)
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="error-state">
    <div class="error-glyph"><DsIcon name="alert-triangle" :size="30" /></div>
    <div class="error-title">{{ title }}</div>
    <div class="error-desc">{{ desc }}</div>
    <button class="btn btn-secondary" style="margin-top: var(--space-5)" @click="emit('retry')">
      <DsIcon name="refresh-cw" :size="16" />重试
    </button>
  </div>
</template>

<style scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-12) var(--space-6);
  text-align: center;
}
.error-glyph {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-lg);
  background: var(--color-danger-bg);
  color: var(--color-danger);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-4);
}
.error-title {
  font: var(--fw-semibold) var(--fs-body-lg) / 1.4 var(--font-sans);
  color: var(--text-primary);
}
.error-desc {
  margin-top: var(--space-2);
  font: var(--fw-regular) var(--fs-secondary) / 1.5 var(--font-sans);
  color: var(--text-secondary);
  max-width: 320px;
}
</style>
