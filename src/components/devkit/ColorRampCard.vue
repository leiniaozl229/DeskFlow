<script setup lang="ts">
/**
 * 色阶卡（设计系统预览专用）：竖向、小色块、按深浅梯度排列，
 * 列出每个 token 的实时解析值，并标注兼容别名（≡）。
 */
import { useAppStore } from '@/stores/app'
import { cssVar } from '@/plugins/echarts'

export interface RampStep {
  token: string
  alias?: string // 兼容别名（旧语义名）
  note?: string // 说明（如 base / hover · 专有）
}

defineProps<{ title: string; steps: RampStep[]; bordered?: boolean }>()

const app = useAppStore()
function val(token: string): string {
  void app.theme // 主题切换时重算
  return cssVar(token)
}
</script>

<template>
  <div class="card card-pad ramp-card">
    <div class="ramp-title">{{ title }}</div>
    <div class="ramp-list">
      <div v-for="s in steps" :key="s.token" class="ramp-row">
        <span class="ramp-chip" :class="{ bordered }" :style="{ background: `var(${s.token})` }" />
        <div class="ramp-info">
          <code class="ramp-token">{{ s.token }}</code>
          <div class="ramp-sub">
            <span class="ramp-val">{{ val(s.token) }}</span>
            <span v-if="s.alias" class="ramp-badge">≡ <code>{{ s.alias }}</code></span>
            <span v-else-if="s.note" class="ramp-badge note">{{ s.note }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ramp-title {
  font: var(--fw-semibold) var(--fs-secondary) / 1 var(--font-sans);
  color: var(--text-primary);
  margin-bottom: var(--space-4);
}
.ramp-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.ramp-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.ramp-chip {
  width: 26px;
  height: 26px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.ramp-chip.bordered {
  box-shadow: inset 0 0 0 1px var(--border);
}
.ramp-info {
  min-width: 0;
  flex: 1;
}
.ramp-token {
  display: block;
  font: var(--fs-caption)/ 1.3 var(--font-num);
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ramp-sub {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-1);
}
.ramp-val {
  font: var(--fs-caption)/ 1 var(--font-num);
  color: var(--text-placeholder);
  text-transform: uppercase;
}
.ramp-badge {
  font: var(--fs-caption)/ 1 var(--font-sans);
  color: var(--text-secondary);
  background: var(--bg-subtle);
  border-radius: var(--radius-xs);
  padding: var(--space-1) var(--space-1);
  white-space: nowrap;
}
.ramp-badge code {
  font: var(--fs-caption)/ 1 var(--font-num);
}
.ramp-badge.note {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
</style>
