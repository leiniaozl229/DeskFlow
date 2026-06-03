<script setup lang="ts">
/** 指标卡迷你折线（轻量 SVG，无需 ECharts 实例） */
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{ data: number[]; color: string; width?: number; height?: number }>(),
  { width: 96, height: 34 },
)

const d = computed(() => {
  const { data, width: W, height: H } = props
  const max = Math.max(...data)
  const min = Math.min(...data)
  const x = (i: number) => (W * i) / (data.length - 1)
  const y = (v: number) => H - 3 - ((H - 6) * (v - min)) / (max - min || 1)
  return data.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
})
</script>

<template>
  <svg :viewBox="`0 0 ${width} ${height}`" :width="width" :height="height" style="display: block">
    <path
      :d="d"
      fill="none"
      :style="{ stroke: color }"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
