<script setup lang="ts">
/** 指标卡：glyph + 大数字 + 语义环比 delta + sparkline。工作台 5 张复用同一组件。 */
import { computed } from 'vue'
import DsIcon from '@/components/base/DsIcon.vue'
import Sparkline from '@/components/charts/Sparkline.vue'
import type { DashboardMetric } from '@/types'

const props = defineProps<{ metric: DashboardMetric }>()

const deltaCls = computed(() =>
  props.metric.deltaDir === 'up' ? 'delta-up' : props.metric.deltaDir === 'down' ? 'delta-down' : 'delta-bad-up',
)
const deltaIcon = computed(() => (props.metric.deltaDir === 'down' ? 'arrow-down-right' : 'arrow-up-right'))
</script>

<template>
  <div class="card metric card-hover">
    <div class="metric-top">
      <span class="metric-glyph" :style="{ background: metric.glyphBg, color: metric.glyphColor }">
        <DsIcon :name="metric.glyph" :size="20" />
      </span>
      <Sparkline :data="metric.spark" :color="metric.sparkColor" />
    </div>
    <div class="metric-label">{{ metric.label }}</div>
    <div class="metric-value ds-metric">
      {{ metric.value }}<span v-if="metric.unit" style="font-size: var(--fs-h3); margin-left: var(--space-1)">{{ metric.unit }}</span>
    </div>
    <div class="metric-delta" :class="deltaCls">
      <DsIcon :name="deltaIcon" :size="14" />
      {{ metric.delta }} <span class="delta-note">{{ metric.deltaNote }}</span>
    </div>
  </div>
</template>
