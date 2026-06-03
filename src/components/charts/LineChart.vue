<script setup lang="ts">
/** 折线趋势图（ECharts）。颜色取 chart token，随主题切换。 */
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { cssVar } from '@/plugins/echarts'
import { useAppStore } from '@/stores/app'

interface Series {
  name: string
  data: number[]
  color: string
}
const props = defineProps<{ series: Series[]; labels: string[]; height?: number }>()

const app = useAppStore()

const option = computed(() => {
  // 依赖 theme 触发重算
  void app.theme
  const grid = cssVar('--chart-grid')
  const tick = cssVar('--chart-tick')
  return {
    grid: { left: 36, right: 12, top: 16, bottom: 28 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: cssVar('--chart-tooltip-bg'),
      borderColor: cssVar('--chart-tooltip-border'),
      textStyle: { color: cssVar('--chart-tooltip-text'), fontSize: 12 },
    },
    xAxis: {
      type: 'category',
      data: props.labels,
      boundaryGap: false,
      axisLine: { lineStyle: { color: cssVar('--chart-axis') } },
      axisTick: { show: false },
      axisLabel: { color: tick, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: grid } },
      axisLabel: { color: tick, fontSize: 11 },
    },
    series: props.series.map((s) => ({
      name: s.name,
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      showSymbol: false,
      data: s.data,
      lineStyle: { width: 2.5, color: cssVar(s.color.replace('var(', '').replace(')', '')) },
      itemStyle: { color: cssVar(s.color.replace('var(', '').replace(')', '')) },
      areaStyle: {
        opacity: 0.14,
        color: cssVar(s.color.replace('var(', '').replace(')', '')),
      },
    })),
  }
})
</script>

<template>
  <VChart class="chart" :option="option" :style="{ height: `${height || 230}px` }" autoresize />
</template>

<style scoped>
.chart {
  width: 100%;
}
</style>
