<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { fetchDashboard, type DashboardData } from '@/api/dashboard'
import { slaColor } from '@/constants/semantic'
import PageContainer from '@/components/pro/PageContainer.vue'
import ChartCard from '@/components/pro/ChartCard.vue'
import StatCard from '@/components/pro/StatCard.vue'
import LineChart from '@/components/charts/LineChart.vue'
import DonutChart from '@/components/charts/DonutChart.vue'
import DsIcon from '@/components/base/DsIcon.vue'
import DsTag from '@/components/base/DsTag.vue'

const router = useRouter()
const loading = ref(true)
const data = ref<DashboardData | null>(null)
const range = ref<'7' | '30'>('7')

const channelTotal = computed(() =>
  data.value ? data.value.channelDist.reduce((a, b) => a + b.value, 0) : 0,
)

async function load() {
  loading.value = true
  data.value = await fetchDashboard()
  loading.value = false
}
onMounted(load)

function openTicket(id: string) {
  router.push({ name: 'ticket-detail', params: { id } })
}
</script>

<template>
  <PageContainer title="工作台">
    <template #subtitle>
      <div class="page-sub">早上好，周磊 · 今天是 6 月 3 日，你有 12 条待办工单</div>
    </template>
    <template #actions>
      <button class="btn btn-secondary" @click="load"><DsIcon name="refresh-cw" :size="16" />刷新</button>
      <button class="btn btn-primary"><DsIcon name="plus" :size="16" />新建工单</button>
    </template>

    <!-- 指标卡 -->
    <div class="metric-row">
      <template v-if="loading">
        <div v-for="n in 5" :key="n" class="card metric"><div class="sk-card" /></div>
      </template>
      <StatCard v-for="m in data?.metrics" v-else :key="m.key" :metric="m" />
    </div>

    <!-- 图表 -->
    <div class="dash-grid">
      <ChartCard title="近 7 日工单量趋势" subtitle="新增与已解决对比">
        <template #tools>
          <div class="chip-toggle">
            <button :class="{ on: range === '7' }" @click="range = '7'">7 天</button>
            <button :class="{ on: range === '30' }" @click="range = '30'">30 天</button>
          </div>
        </template>
        <div v-if="data" style="margin: var(--space-3) 0 var(--space-4)">
          <LineChart
            :labels="data.trend.labels"
            :series="[
              { name: '新增', data: data.trend.created, color: 'var(--chart-1)' },
              { name: '已解决', data: data.trend.resolved, color: 'var(--chart-7)' },
            ]"
          />
        </div>
        <div class="legend">
          <div class="legend-item"><span class="sw" style="background: var(--chart-1)" />新增工单</div>
          <div class="legend-item"><span class="sw" style="background: var(--chart-7)" />已解决工单</div>
        </div>
      </ChartCard>

      <ChartCard title="渠道占比">
        <div v-if="data" class="donut-wrap">
          <div class="donut-ring">
            <DonutChart :data="data.channelDist" :size="180" />
            <div class="donut-center">
              <div class="ds-num donut-total">{{ channelTotal.toLocaleString() }}</div>
              <div class="donut-label">本周工单</div>
            </div>
          </div>
          <div class="donut-legend">
            <div v-for="c in data.channelDist" :key="c.label" class="donut-row">
              <span class="sw" :style="{ background: c.color }" />
              <span class="donut-name">{{ c.label }}</span>
              <span class="ds-num donut-val">{{ c.value }}</span>
              <span class="ds-num donut-pct">{{ Math.round((c.value / channelTotal) * 100) }}%</span>
            </div>
          </div>
        </div>
      </ChartCard>
    </div>

    <!-- 我的待办 -->
    <div class="card card-pad">
      <div class="panel-head" style="margin-bottom: var(--space-2)">
        <div class="panel-title">我的待办</div>
        <button class="btn btn-text" @click="router.push({ name: 'tickets' })">
          查看全部<DsIcon name="chevron-right" :size="16" />
        </button>
      </div>
      <div>
        <div v-for="t in data?.todos" :key="t.id" class="todo-item" @click="openTicket(t.id)">
          <DsTag :priority="t.priority" />
          <span class="todo-id ds-num">#{{ t.id }}</span>
          <span class="todo-title">{{ t.title }}</span>
          <DsTag :status="t.status" />
          <span class="todo-sla ds-num" :style="{ color: slaColor(t.slaState), width: '96px', textAlign: 'right' }">
            {{ t.slaState !== 'done' ? t.sla : '—' }}
          </span>
        </div>
      </div>
    </div>
  </PageContainer>
</template>

<style scoped>
.sk-card {
  height: 96px;
  border-radius: var(--radius-md);
  background: linear-gradient(90deg, var(--bg-subtle) 25%, var(--gray-100) 37%, var(--bg-subtle) 63%);
  background-size: 400% 100%;
  animation: sk-shimmer 1.3s ease infinite;
}
@keyframes sk-shimmer {
  0% { background-position: 100% 50%; }
  100% { background-position: 0 50%; }
}
.donut-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: var(--space-2);
}
.donut-ring {
  position: relative;
  width: 180px;
  height: 180px;
}
.donut-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.donut-total {
  font-size: var(--fs-h2);
  font-weight: var(--fw-extrabold);
  color: var(--text-primary);
}
.donut-label {
  font-size: var(--fs-caption);
  color: var(--text-secondary);
}
.donut-legend {
  width: 100%;
  margin-top: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.donut-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.donut-row .sw {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-xs);
}
.donut-name {
  font-size: var(--fs-secondary);
  color: var(--text-primary);
  font-weight: var(--fw-medium);
}
.donut-val {
  margin-left: auto;
  font-size: var(--fs-secondary);
  font-weight: var(--fw-bold);
  color: var(--text-primary);
}
.donut-pct {
  font-size: var(--fs-caption);
  color: var(--text-placeholder);
  width: 40px;
  text-align: right;
}
</style>
