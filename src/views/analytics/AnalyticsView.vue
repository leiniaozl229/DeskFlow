<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import VChart from 'vue-echarts'
import { cssVar } from '@/plugins/echarts'
import { useAppStore } from '@/stores/app'
import { fetchAgentRanking } from '@/api/dashboard'
import { TREND, CHANNEL_DIST } from '@/mock/data'
import PageContainer from '@/components/pro/PageContainer.vue'
import ChartCard from '@/components/pro/ChartCard.vue'
import DsAvatar from '@/components/base/DsAvatar.vue'
import DsSelect from '@/components/base/DsSelect.vue'
import { avFor } from '@/constants/semantic'
import type { Member } from '@/types'

const app = useAppStore()
const range = ref('7')
const RANGE_OPTIONS = [
  { value: '7', label: '近 7 天' },
  { value: '30', label: '近 30 天' },
  { value: '90', label: '近 90 天' },
]
const ranking = ref<Member[]>([])
const maxHandled = computed(() => Math.max(...ranking.value.map((m) => m.handled), 1))

onMounted(async () => {
  ranking.value = await fetchAgentRanking()
})

const tooltip = () => ({
  backgroundColor: cssVar('--chart-tooltip-bg'),
  borderColor: cssVar('--chart-tooltip-border'),
  textStyle: { color: cssVar('--chart-tooltip-text'), fontSize: 12 },
})

/* SLA 达成率 仪表盘 */
const gaugeOption = computed(() => {
  void app.theme
  return {
    series: [
      {
        type: 'gauge',
        startAngle: 210,
        endAngle: -30,
        min: 0,
        max: 100,
        progress: { show: true, width: 14, itemStyle: { color: cssVar('--chart-good') } },
        axisLine: { lineStyle: { width: 14, color: [[1, cssVar('--bg-subtle')]] } },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        pointer: { show: false },
        anchor: { show: false },
        title: { show: true, offsetCenter: [0, '38%'], fontSize: 13, color: cssVar('--text-secondary') },
        detail: {
          valueAnimation: true,
          fontSize: 34,
          fontWeight: 800,
          offsetCenter: [0, '-6%'],
          formatter: '{value}%',
          color: cssVar('--text-primary'),
        },
        data: [{ value: 98.6, name: 'SLA 达成率' }],
      },
    ],
  }
})

/* 工单量趋势 柱状 */
const barOption = computed(() => {
  void app.theme
  return {
    grid: { left: 36, right: 12, top: 16, bottom: 28 },
    tooltip: { trigger: 'axis', ...tooltip() },
    legend: { data: ['新增', '已解决'], textStyle: { color: cssVar('--chart-legend') }, top: 0, right: 0 },
    xAxis: {
      type: 'category',
      data: TREND.labels,
      axisLine: { lineStyle: { color: cssVar('--chart-axis') } },
      axisTick: { show: false },
      axisLabel: { color: cssVar('--chart-tick'), fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: cssVar('--chart-grid') } },
      axisLabel: { color: cssVar('--chart-tick'), fontSize: 11 },
    },
    series: [
      { name: '新增', type: 'bar', data: TREND.created, itemStyle: { color: cssVar('--chart-1'), borderRadius: [4, 4, 0, 0] }, barWidth: 14 },
      { name: '已解决', type: 'bar', data: TREND.resolved, itemStyle: { color: cssVar('--chart-7'), borderRadius: [4, 4, 0, 0] }, barWidth: 14 },
    ],
  }
})

/* 解决漏斗 */
const funnelOption = computed(() => {
  void app.theme
  return {
    tooltip: { trigger: 'item', ...tooltip() },
    series: [
      {
        type: 'funnel',
        left: '6%',
        right: '6%',
        top: 10,
        bottom: 10,
        minSize: '34%',
        gap: 3,
        label: { color: cssVar('--text-inverse'), fontWeight: 600, fontSize: 12 },
        data: [
          { value: 1156, name: '新建', itemStyle: { color: cssVar('--chart-seq-5') } },
          { value: 1042, name: '响应', itemStyle: { color: cssVar('--chart-seq-4') } },
          { value: 936, name: '解决', itemStyle: { color: cssVar('--chart-seq-3') } },
          { value: 902, name: '关闭', itemStyle: { color: cssVar('--chart-seq-2') } },
        ],
      },
    ],
  }
})

/* 渠道分布 饼图 */
const pieOption = computed(() => {
  void app.theme
  return {
    tooltip: { trigger: 'item', ...tooltip(), formatter: '{b}: {c} ({d}%)' },
    legend: { bottom: 0, textStyle: { color: cssVar('--chart-legend') } },
    series: [
      {
        type: 'pie',
        radius: ['40%', '66%'],
        center: ['50%', '44%'],
        itemStyle: { borderColor: cssVar('--bg-card'), borderWidth: 3 },
        label: { show: false },
        data: CHANNEL_DIST.map((c) => ({
          name: c.label,
          value: c.value,
          itemStyle: { color: cssVar(c.color.replace('var(', '').replace(')', '')) },
        })),
      },
    ],
  }
})
</script>

<template>
  <PageContainer title="数据看板" subtitle="SLA、工单量、坐席效率与漏斗分析">
    <template #actions>
      <DsSelect v-model="range" :options="RANGE_OPTIONS" width="120px" />
    </template>

    <div class="analytics-grid">
      <ChartCard title="SLA 达成率" subtitle="目标 ≥ 95%">
        <VChart :option="gaugeOption" style="height: 240px" autoresize />
      </ChartCard>

      <ChartCard title="工单量趋势" subtitle="新增 vs 已解决" class="span-2">
        <VChart :option="barOption" style="height: 240px" autoresize />
      </ChartCard>

      <ChartCard title="工单解决漏斗" subtitle="新建 → 响应 → 解决 → 关闭">
        <VChart :option="funnelOption" style="height: 260px" autoresize />
      </ChartCard>

      <ChartCard title="渠道分布">
        <VChart :option="pieOption" style="height: 260px" autoresize />
      </ChartCard>

      <ChartCard title="坐席处理量排行" subtitle="本周">
        <div class="rank-list">
          <div v-for="(m, i) in ranking" :key="m.id" class="rank-row">
            <span class="rank-no" :class="{ top: i < 3 }">{{ i + 1 }}</span>
            <DsAvatar :name="m.name" :color="avFor(m.name)" :size="28" />
            <span class="rank-name">{{ m.name }}</span>
            <div class="rank-bar"><div class="rank-fill" :style="{ width: `${(m.handled / maxHandled) * 100}%` }" /></div>
            <span class="ds-num rank-val">{{ m.handled }}</span>
          </div>
        </div>
      </ChartCard>
    </div>
  </PageContainer>
</template>

<style scoped>
.analytics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}
.span-2 {
  grid-column: span 1;
}
.rank-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-top: var(--space-2);
}
.rank-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.rank-no {
  width: 22px;
  height: 22px;
  border-radius: var(--radius-xs);
  background: var(--bg-subtle);
  color: var(--text-secondary);
  font: var(--fw-bold) var(--fs-caption) / 22px var(--font-num);
  text-align: center;
  flex-shrink: 0;
}
.rank-no.top {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.rank-name {
  font-size: var(--fs-secondary);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
  width: 48px;
  flex-shrink: 0;
}
.rank-bar {
  flex: 1;
  height: 8px;
  background: var(--bg-subtle);
  border-radius: 999px;
  overflow: hidden;
}
.rank-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--chart-seq-4), var(--color-primary));
}
.rank-val {
  font-size: var(--fs-secondary);
  font-weight: var(--fw-bold);
  color: var(--text-primary);
  width: 48px;
  text-align: right;
}
</style>
