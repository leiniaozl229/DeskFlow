<script setup lang="ts">
/** 环形图（ECharts），用于渠道占比。中心总数由父级叠加。 */
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { cssVar } from '@/plugins/echarts'
import { useAppStore } from '@/stores/app'

interface Slice {
  label: string
  value: number
  color: string
}
const props = defineProps<{ data: Slice[]; size?: number }>()
const app = useAppStore()

const option = computed(() => {
  void app.theme
  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: cssVar('--chart-tooltip-bg'),
      borderColor: cssVar('--chart-tooltip-border'),
      textStyle: { color: cssVar('--chart-tooltip-text'), fontSize: 12 },
      formatter: '{b}: {c} ({d}%)',
    },
    series: [
      {
        type: 'pie',
        radius: ['62%', '86%'],
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        itemStyle: { borderColor: cssVar('--bg-card'), borderWidth: 3 },
        data: props.data.map((d) => ({
          name: d.label,
          value: d.value,
          itemStyle: { color: cssVar(d.color.replace('var(', '').replace(')', '')) },
        })),
      },
    ],
  }
})
</script>

<template>
  <VChart
    class="chart"
    :option="option"
    :style="{ width: `${size || 180}px`, height: `${size || 180}px` }"
    autoresize
  />
</template>
