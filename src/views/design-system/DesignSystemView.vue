<script setup lang="ts">
/**
 * 设计系统预览页 —— token + 组件清单的「活文档」。
 * 实时读取 CSS 变量值，随暗色主题切换。对应 docs/component-inventory.md。
 * 布局：左侧分类菜单（滚动高亮）+ 右侧内容；色板均置于卡片容器内。
 */
import { ref, onMounted, onBeforeUnmount } from 'vue'
import PageContainer from '@/components/pro/PageContainer.vue'
import ColorRampCard, { type RampStep } from '@/components/devkit/ColorRampCard.vue'
import DsIcon from '@/components/base/DsIcon.vue'
import DsTag from '@/components/base/DsTag.vue'
import DsAvatar from '@/components/base/DsAvatar.vue'
import DsChannel from '@/components/base/DsChannel.vue'
import DsSelect from '@/components/base/DsSelect.vue'
import StatusSteps from '@/components/pro/StatusSteps.vue'
import StatCard from '@/components/pro/StatCard.vue'
import ChartCard from '@/components/pro/ChartCard.vue'
import EmptyState from '@/components/pro/EmptyState.vue'
import ErrorState from '@/components/pro/ErrorState.vue'
import LineChart from '@/components/charts/LineChart.vue'
import { STATUS, PRIORITY, CHANNEL, STATUS_OPTIONS } from '@/constants/semantic'
import { METRICS, TREND } from '@/mock/data'
import { useAppStore } from '@/stores/app'
import type { TicketStatus, TicketPriority, Channel } from '@/types'

const app = useAppStore()

/* —— 颜色：语义色阶（命名对齐 Element，竖向深浅梯度，标注兼容别名）—— */
const SEMANTIC = ['primary', 'success', 'warning', 'danger', 'info'] as const
const SEM_TITLE: Record<string, string> = {
  primary: '主色 Primary',
  success: '成功 Success',
  warning: '警告 Warning',
  danger: '危险 Danger',
  info: '信息 Info',
}
function ramp(key: string): RampStep[] {
  return [
    { token: `--color-${key}-light-9`, alias: `--color-${key}-bg` },
    { token: `--color-${key}-light-8` },
    { token: `--color-${key}-light-7` },
    { token: `--color-${key}-light-5` },
    { token: `--color-${key}-light-3` },
    { token: `--color-${key}`, note: 'base' },
    { token: `--color-${key}-hover`, note: 'hover · 专有' },
    { token: `--color-${key}-dark-2`, alias: `--color-${key}-active` },
  ]
}

/* —— 颜色：中性（文本 / 背景填充 / 边框 / 灰阶）—— */
const textSteps: RampStep[] = [
  { token: '--text-color-primary', alias: '--text-primary' },
  { token: '--text-color-regular', note: 'Element regular' },
  { token: '--text-color-secondary', alias: '--text-secondary' },
  { token: '--text-color-placeholder', alias: '--text-placeholder' },
  { token: '--text-color-disabled', alias: '--text-disabled' },
  { token: '--text-color-inverse', alias: '--text-inverse' },
]
const fillSteps: RampStep[] = [
  { token: '--bg-color', alias: '--bg-card' },
  { token: '--fill-color-blank', note: 'Element blank' },
  { token: '--fill-color-lighter' },
  { token: '--fill-color-extra-light' },
  { token: '--fill-color-light', alias: '--bg-subtle' },
  { token: '--fill-color' },
  { token: '--fill-color-dark' },
  { token: '--fill-color-darker' },
  { token: '--bg-color-page', alias: '--bg-page' },
  { token: '--bg-color-overlay', alias: '--bg-overlay' },
]
const borderSteps: RampStep[] = [
  { token: '--border-color-extra-light' },
  { token: '--border-color-lighter', alias: '--divider' },
  { token: '--border-color-light' },
  { token: '--border-color', alias: '--border' },
  { token: '--border-color-dark', alias: '--border-strong' },
  { token: '--border-color-darker' },
  { token: '--border-color-hover', alias: '--border-hover' },
]
const graySteps: RampStep[] = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'].map(
  (g) => ({ token: `--gray-${g}` }),
)

/* —— 图表配色（同样以色阶卡形式展示）—— */
const chartCat: RampStep[] = Array.from({ length: 8 }, (_, i) => ({ token: `--chart-${i + 1}` }))
const chartSeq: RampStep[] = Array.from({ length: 6 }, (_, i) => ({ token: `--chart-seq-${i + 1}` }))
const chartSemantic: RampStep[] = [
  { token: '--chart-good', note: '达标' },
  { token: '--chart-warn', note: '警示' },
  { token: '--chart-bad', note: '异常' },
]
const chartChannel: RampStep[] = [
  { token: '--chart-channel-online', note: '在线' },
  { token: '--chart-channel-email', note: '邮件' },
  { token: '--chart-channel-phone', note: '电话' },
]
const chartAux: RampStep[] = [
  { token: '--chart-axis', note: '坐标轴' },
  { token: '--chart-grid', note: '网格' },
  { token: '--chart-tick', note: '刻度' },
  { token: '--chart-legend', note: '图例' },
  { token: '--chart-tooltip-bg', note: 'tooltip 底' },
  { token: '--chart-tooltip-text', note: 'tooltip 文字' },
  { token: '--chart-tooltip-border', note: 'tooltip 边' },
]

const typeScale = [
  { cls: 'ds-h1', name: 'H1 / 标题1', token: '--fs-h1 · 30 / 800' },
  { cls: 'ds-h2', name: 'H2 / 页面标题', token: '--fs-h2 · 24 / 700' },
  { cls: 'ds-h3', name: 'H3', token: '--fs-h3 · 20 / 700' },
  { cls: 'ds-h4', name: 'H4 / 卡片标题', token: '--fs-h4 · 18 / 600' },
  { cls: 'ds-body-strong', name: '正文 加强', token: '--fs-body · 14 / 600' },
  { cls: 'ds-body', name: '正文', token: '--fs-body · 14 / 400' },
  { cls: 'ds-secondary', name: '次要文字', token: '--fs-secondary · 13' },
  { cls: 'ds-caption', name: '辅助说明', token: '--fs-caption · 12' },
]

const spacing = [
  { token: '--space-1', px: 4 },
  { token: '--space-2', px: 8 },
  { token: '--space-3', px: 12 },
  { token: '--space-4', px: 16 },
  { token: '--space-5', px: 20 },
  { token: '--space-6', px: 24 },
  { token: '--space-8', px: 32 },
  { token: '--space-10', px: 40 },
  { token: '--space-12', px: 48 },
  { token: '--space-16', px: 64 },
]
const radii = [
  { token: '--radius-xs', label: 'xs · 6' },
  { token: '--radius-sm', label: 'sm · 8' },
  { token: '--radius-md', label: 'md · 12' },
  { token: '--radius-lg', label: 'lg · 16' },
  { token: '--radius-xl', label: 'xl · 20' },
  { token: '--radius-pill', label: 'pill' },
]
const shadows = [
  { token: '--shadow-card', label: 'card · 静止卡片' },
  { token: '--shadow-hover', label: 'hover · 抬起' },
  { token: '--shadow-popover', label: 'popover · 弹层' },
]

const channels = Object.keys(CHANNEL) as Channel[]
const statuses = Object.keys(STATUS) as TicketStatus[]
const priorities = Object.keys(PRIORITY) as TicketPriority[]

const lineSeries = [
  { name: '新增', data: TREND.created, color: 'var(--chart-1)' },
  { name: '已解决', data: TREND.resolved, color: 'var(--chart-7)' },
]
const selDemo = ref('')

/* —— 左侧分类菜单 + 滚动高亮 —— */
const sections = [
  { id: 'colors', label: '颜色' },
  { id: 'type', label: '字体' },
  { id: 'spacing', label: '间距 / 圆角 / 阴影' },
  { id: 'buttons', label: '按钮' },
  { id: 'forms', label: '表单' },
  { id: 'tags', label: '标签 / 语义' },
  { id: 'data', label: '表格 / 步骤 / 头像' },
  { id: 'pro', label: 'Pro 组件' },
  { id: 'states', label: '状态' },
  { id: 'charts', label: '图表色' },
  { id: 'icons', label: '图标' },
]
const activeId = ref('colors')
let scrollEl: HTMLElement | null = null

function scrollTo(id: string) {
  document.getElementById(`ds-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
function onScroll() {
  if (!scrollEl) return
  const base = scrollEl.getBoundingClientRect().top
  let cur = sections[0].id
  for (const s of sections) {
    const el = document.getElementById(`ds-${s.id}`)
    if (el && el.getBoundingClientRect().top - base <= 90) cur = s.id
  }
  activeId.value = cur
}
onMounted(() => {
  scrollEl = document.querySelector('.content')
  scrollEl?.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => scrollEl?.removeEventListener('scroll', onScroll))
</script>

<template>
  <PageContainer>
    <div class="ds-layout">
      <!-- 左侧分类菜单 -->
      <nav class="ds-menu">
        <button
          v-for="s in sections"
          :key="s.id"
          class="ds-menu-item"
          :class="{ active: activeId === s.id }"
          @click="scrollTo(s.id)"
        >
          {{ s.label }}
        </button>
      </nav>

      <!-- 右侧内容 -->
      <div class="ds-main">
        <!-- 页头：仅占内容列，不延伸到左侧菜单上方 -->
        <div class="page-head ds-head">
          <div>
            <div class="page-title">设计系统</div>
            <div class="page-sub">Token 与组件清单的活文档 · 实时读取变量值，随主题切换</div>
          </div>
          <div class="head-actions">
            <button class="btn btn-secondary" @click="app.toggleTheme()">
              <DsIcon :name="app.theme === 'dark' ? 'sun' : 'moon'" :size="16" />{{ app.theme === 'dark' ? '浅色' : '暗色' }}预览
            </button>
          </div>
        </div>

        <!-- ============ 颜色 ============ -->
        <section id="ds-colors" class="ds-sec">
          <h2 class="ds-sec-title">颜色 Tokens</h2>
          <p class="ds-sec-desc">
            命名对齐 Element（base / light-3·5·7·8·9 / dark-2），竖向按深→浅梯度排列；「≡」标注兼容别名，「专有」为 Element 无对应档。
          </p>

          <div class="ds-block-title">语义色阶</div>
          <div class="ramp-grid">
            <ColorRampCard v-for="k in SEMANTIC" :key="k" :title="SEM_TITLE[k]" :steps="ramp(k)" />
          </div>

          <div class="ds-block-title" style="margin-top: var(--space-6)">中性 · 文本 / 背景填充 / 边框 / 灰阶</div>
          <div class="ramp-grid">
            <ColorRampCard title="文本 Text" :steps="textSteps" bordered />
            <ColorRampCard title="背景 / 填充 Fill" :steps="fillSteps" bordered />
            <ColorRampCard title="边框 Border" :steps="borderSteps" bordered />
            <ColorRampCard title="灰阶 Gray（primitive 调色板）" :steps="graySteps" bordered />
          </div>
        </section>

        <!-- ============ 字体 ============ -->
        <section id="ds-type" class="ds-sec">
          <h2 class="ds-sec-title">字体与排版</h2>
          <div class="card card-pad">
            <div v-for="t in typeScale" :key="t.cls" class="type-row">
              <span :class="t.cls">{{ t.name }}</span>
              <code class="type-token">.{{ t.cls }} · {{ t.token }}</code>
            </div>
            <div class="type-row" style="border: none">
              <span class="ds-metric">2,486<span style="font-size: var(--fs-h3)">%</span></span>
              <code class="type-token">.ds-metric · 等宽数字 / 指标专用</code>
            </div>
          </div>
        </section>

        <!-- ============ 间距 / 圆角 / 阴影 ============ -->
        <section id="ds-spacing" class="ds-sec">
          <h2 class="ds-sec-title">间距 · 圆角 · 阴影</h2>
          <div class="triple-grid">
            <div class="card card-pad">
              <div class="ds-block-title">间距（8pt 栅格）</div>
              <div v-for="s in spacing" :key="s.token" class="space-row">
                <span class="space-bar" :style="{ width: `var(${s.token})` }" />
                <code class="space-token">{{ s.token }}</code>
                <span class="space-px ds-num">{{ s.px }}px</span>
              </div>
            </div>
            <div class="card card-pad">
              <div class="ds-block-title">圆角</div>
              <div class="radius-grid">
                <div v-for="r in radii" :key="r.token" class="radius-item">
                  <div class="radius-box" :style="{ borderRadius: `var(${r.token})` }" />
                  <code class="space-token">{{ r.label }}</code>
                </div>
              </div>
            </div>
            <div class="card card-pad">
              <div class="ds-block-title">阴影 / 层级</div>
              <div class="shadow-grid">
                <div v-for="s in shadows" :key="s.token" class="shadow-item">
                  <div class="shadow-box" :style="{ boxShadow: `var(${s.token})` }" />
                  <code class="space-token">{{ s.label }}</code>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ============ 按钮 ============ -->
        <section id="ds-buttons" class="ds-sec">
          <h2 class="ds-sec-title">按钮</h2>
          <div class="card card-pad demo-rows">
            <div class="demo-row">
              <button class="btn btn-primary"><DsIcon name="plus" :size="16" />主按钮</button>
              <button class="btn btn-secondary">次按钮</button>
              <button class="btn btn-text">文字按钮</button>
              <button class="btn btn-danger"><DsIcon name="trash-2" :size="16" />危险</button>
              <button class="btn btn-primary" disabled>禁用</button>
            </div>
            <div class="demo-row">
              <button class="btn btn-primary btn-lg">大号 Large</button>
              <button class="btn btn-primary">默认 36px</button>
              <button class="btn btn-primary btn-sm">小号 Small</button>
              <button class="btn btn-secondary btn-icon"><DsIcon name="more-horizontal" :size="18" /></button>
              <button class="icon-btn"><DsIcon name="bell" :size="18" /></button>
            </div>
          </div>
        </section>

        <!-- ============ 表单 ============ -->
        <section id="ds-forms" class="ds-sec">
          <h2 class="ds-sec-title">输入 / 下拉</h2>
          <div class="card card-pad form-grid">
            <div>
              <label class="field-label">普通输入框</label>
              <label class="input"><input placeholder="请输入内容" /></label>
            </div>
            <div>
              <label class="field-label">搜索框</label>
              <label class="input"><span class="input-affix"><DsIcon name="search" :size="18" /></span><input placeholder="搜索工单号、标题或客户" /></label>
            </div>
            <div>
              <label class="field-label">下拉选择 DsSelect</label>
              <DsSelect v-model="selDemo" :options="STATUS_OPTIONS" placeholder="选择状态" />
            </div>
            <div>
              <label class="field-label">禁用态</label>
              <label class="input"><input placeholder="不可编辑" disabled /></label>
            </div>
          </div>
        </section>

        <!-- ============ 标签 / 语义 ============ -->
        <section id="ds-tags" class="ds-sec">
          <h2 class="ds-sec-title">标签与语义映射</h2>
          <div class="pair-grid">
            <div class="card card-pad">
              <div class="ds-block-title">优先级 → 颜色（绑定）</div>
              <div class="demo-row" style="margin-bottom: var(--space-4)">
                <DsTag v-for="p in priorities" :key="p" :priority="p" />
              </div>
              <table class="map-table">
                <tr v-for="p in priorities" :key="p"><td><DsTag :priority="p" /></td><td><code>{{ p }}</code></td><td class="muted">{{ PRIORITY[p].cls }}</td></tr>
              </table>
            </div>
            <div class="card card-pad">
              <div class="ds-block-title">状态 → 颜色（绑定）</div>
              <div class="demo-row" style="margin-bottom: var(--space-4)">
                <DsTag v-for="s in statuses" :key="s" :status="s" />
              </div>
              <table class="map-table">
                <tr v-for="s in statuses" :key="s"><td><DsTag :status="s" /></td><td><code>{{ s }}</code></td><td class="muted">{{ STATUS[s].cls }}</td></tr>
              </table>
            </div>
            <div class="card card-pad">
              <div class="ds-block-title">渠道 → 图标 + 锁定色</div>
              <div class="demo-row" style="margin-bottom: var(--space-4)"><DsChannel v-for="c in channels" :key="c" :ch="c" /></div>
              <table class="map-table">
                <tr v-for="c in channels" :key="c"><td><DsChannel :ch="c" /></td><td><code>{{ c }}</code></td><td class="muted">{{ CHANNEL[c].icon }}</td></tr>
              </table>
            </div>
            <div class="card card-pad">
              <div class="ds-block-title">其它标签变体</div>
              <div class="demo-row">
                <DsTag cls="tag-primary">Primary</DsTag>
                <DsTag cls="tag-info">Info</DsTag>
                <DsTag cls="tag-neutral">Neutral</DsTag>
                <DsTag square cls="tag-primary">VIP</DsTag>
                <DsTag square cls="tag-success">已实名</DsTag>
              </div>
              <div class="ds-block-title" style="margin-top: var(--space-5)">SLA 倒计时配色</div>
              <div class="demo-row">
                <span class="ds-num" style="font-weight: var(--fw-bold); color: var(--color-success)">剩余 05:42:10</span>
                <span class="ds-num" style="font-weight: var(--fw-bold); color: var(--color-warning)">剩余 02:14:30</span>
                <span class="ds-num" style="font-weight: var(--fw-bold); color: var(--color-danger)">已超时 00:42</span>
              </div>
            </div>
          </div>
        </section>

        <!-- ============ 表格 / 步骤 / 头像 ============ -->
        <section id="ds-data" class="ds-sec">
          <h2 class="ds-sec-title">表格 · 步骤条 · 头像</h2>
          <div class="card table-wrap" style="margin-bottom: var(--space-4)">
            <table class="table">
              <thead><tr><th>工单号</th><th>客户</th><th>渠道</th><th>优先级</th><th>状态</th></tr></thead>
              <tbody>
                <tr><td class="ds-num">#T-20486</td><td><div class="cell-cust"><DsAvatar name="林晓彤" color="var(--chart-1)" :size="28" />林晓彤</div></td><td><DsChannel ch="online" /></td><td><DsTag priority="urgent" /></td><td><DsTag status="working" /></td></tr>
                <tr><td class="ds-num">#T-20485</td><td><div class="cell-cust"><DsAvatar name="陈宇航" color="var(--chart-2)" :size="28" />陈宇航</div></td><td><DsChannel ch="email" /></td><td><DsTag priority="high" /></td><td><DsTag status="waiting" /></td></tr>
                <tr><td class="ds-num">#T-20484</td><td><div class="cell-cust"><DsAvatar name="王梓萱" color="var(--chart-5)" :size="28" />王梓萱</div></td><td><DsChannel ch="phone" /></td><td><DsTag priority="medium" /></td><td><DsTag status="pending" /></td></tr>
              </tbody>
            </table>
          </div>
          <div class="pair-grid">
            <div class="card card-pad">
              <div class="ds-block-title">状态步骤条</div>
              <StatusSteps :current="2" />
            </div>
            <div class="card card-pad">
              <div class="ds-block-title">头像（首字母 + 哈希取色）</div>
              <div class="demo-row">
                <DsAvatar name="周磊" color="var(--chart-4)" :size="40" />
                <DsAvatar name="孙倩" color="var(--chart-2)" :size="32" />
                <DsAvatar name="李娜" color="var(--chart-7)" :size="28" />
                <DsAvatar name="王浩" color="var(--chart-6)" :size="24" />
              </div>
            </div>
          </div>
        </section>

        <!-- ============ Pro 组件 ============ -->
        <section id="ds-pro" class="ds-sec">
          <h2 class="ds-sec-title">Pro 业务组件</h2>
          <div class="ds-block-title">StatCard 指标卡</div>
          <div class="metric-row" style="grid-template-columns: repeat(3, 1fr); margin-bottom: var(--space-5)">
            <StatCard v-for="m in METRICS.slice(0, 3)" :key="m.key" :metric="m" />
          </div>
          <div class="ds-block-title">ChartCard + 折线</div>
          <ChartCard title="近 7 日工单量趋势" subtitle="新增与已解决对比">
            <LineChart :labels="TREND.labels" :series="lineSeries" :height="200" />
          </ChartCard>
        </section>

        <!-- ============ 状态 ============ -->
        <section id="ds-states" class="ds-sec">
          <h2 class="ds-sec-title">状态组件（空 / 错误 / 加载）</h2>
          <div class="pair-grid">
            <div class="card"><EmptyState title="暂无待办" desc="喝杯咖啡，休息一下 ☕"><button class="btn btn-primary">新建工单</button></EmptyState></div>
            <div class="card"><ErrorState /></div>
          </div>
          <div class="card card-pad" style="margin-top: var(--space-4)">
            <div class="ds-block-title">骨架屏（加载态）</div>
            <div class="sk-demo">
              <span class="sk" style="width: 30%" /><span class="sk" style="width: 80%" /><span class="sk" style="width: 60%" />
            </div>
          </div>
        </section>

        <!-- ============ 图表色 ============ -->
        <section id="ds-charts" class="ds-sec">
          <h2 class="ds-sec-title">图表配色（锁定）</h2>
          <p class="ds-sec-desc">
            仅供 ECharts；同一维度跨图必须同色。分类循环 chart-1~8，顺序为单色相浅→深，语义/渠道为锁定配色。
          </p>
          <div class="ramp-grid">
            <ColorRampCard title="分类 Categorical（chart-1~8）" :steps="chartCat" />
            <ColorRampCard title="单色顺序 Sequential（seq-1~6）" :steps="chartSeq" />
            <ColorRampCard title="语义 Semantic" :steps="chartSemantic" />
            <ColorRampCard title="渠道 Channel（与标签同色）" :steps="chartChannel" />
            <ColorRampCard title="辅助 Auxiliary" :steps="chartAux" bordered />
          </div>
        </section>

        <!-- ============ 图标 ============ -->
        <section id="ds-icons" class="ds-sec">
          <h2 class="ds-sec-title">图标（Lucide · stroke 1.8）</h2>
          <div class="card card-pad icon-grid">
            <div v-for="n in ['layout-dashboard','ticket','book-open','bar-chart-3','settings','search','bell','plus','check','user-plus','message-circle','mail','phone','sparkles','wand-2','file-text','refresh-cw','download','eye','more-horizontal','chevron-down','arrow-left','send','paperclip']" :key="n" class="icon-cell">
              <DsIcon :name="n" :size="20" />
              <code>{{ n }}</code>
            </div>
          </div>
        </section>
      </div>
    </div>
  </PageContainer>
</template>

<style scoped>
/* —— 两栏布局：左菜单 + 右内容 —— */
.ds-layout {
  display: grid;
  grid-template-columns: 172px 1fr;
  gap: var(--space-6);
  align-items: start;
}
.ds-menu {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-2);
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}
.ds-menu-item {
  text-align: left;
  border: none;
  background: transparent;
  height: 36px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-sm);
  font: var(--fw-medium) var(--fs-secondary) / 1 var(--font-sans);
  color: var(--text-secondary);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background 0.14s, color 0.14s;
}
.ds-menu-item:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}
.ds-menu-item.active {
  background: var(--color-primary-bg);
  color: var(--color-primary);
  font-weight: var(--fw-semibold);
}
.ds-main {
  min-width: 0;
}

.ds-sec {
  margin-bottom: var(--space-10);
  scroll-margin-top: var(--space-4);
}
.ds-sec-title {
  font: var(--fw-bold) var(--fs-h3) / 1.3 var(--font-sans);
  color: var(--text-primary);
  margin: 0 0 var(--space-4);
}
.ds-sec-desc {
  margin: -8px 0 var(--space-5);
  font: var(--fw-regular) var(--fs-secondary) / 1.6 var(--font-sans);
  color: var(--text-secondary);
  max-width: 760px;
}
.ramp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-4);
}
.ds-block {
  margin-bottom: var(--space-4);
}
.ds-block-title {
  font: var(--fw-semibold) var(--fs-secondary) / 1 var(--font-sans);
  color: var(--text-secondary);
  margin-bottom: var(--space-4);
}
.demo-rows {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

/* type */
.type-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--divider);
}
.type-token {
  font: var(--fs-caption)/ 1 var(--font-num);
  color: var(--text-placeholder);
  flex-shrink: 0;
}

/* spacing / radius / shadow */
.triple-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: var(--space-4);
}
.space-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) 0;
}
.space-bar {
  height: 16px;
  background: var(--color-primary);
  border-radius: var(--radius-xs);
  flex-shrink: 0;
}
.space-token {
  font: var(--fs-caption)/ 1 var(--font-num);
  color: var(--text-secondary);
}
.space-px {
  margin-left: auto;
  font-size: var(--fs-caption);
  color: var(--text-placeholder);
}
.radius-grid,
.shadow-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: var(--space-4);
}
.radius-item,
.shadow-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}
.radius-box {
  width: 100%;
  height: 56px;
  background: var(--color-primary-bg);
  border: 1.5px solid var(--color-primary);
}
.shadow-box {
  width: 100%;
  height: 56px;
  background: var(--bg-card);
  border-radius: var(--radius-md);
}

/* forms */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-5);
}

/* maps */
.pair-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}
.map-table {
  width: 100%;
  border-collapse: collapse;
}
.map-table td {
  padding: var(--space-2) var(--space-2) var(--space-2) 0;
  font: var(--fs-caption)/ 1 var(--font-num);
}
.map-table code {
  color: var(--text-secondary);
}

/* skeleton */
.sk-demo {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.sk {
  display: inline-block;
  height: 12px;
  border-radius: var(--radius-xs);
  background: linear-gradient(90deg, var(--bg-subtle) 25%, var(--gray-100) 37%, var(--bg-subtle) 63%);
  background-size: 400% 100%;
  animation: sk-shimmer 1.3s ease infinite;
}
@keyframes sk-shimmer {
  0% { background-position: 100% 50%; }
  100% { background-position: 0 50%; }
}

/* icons */
.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: var(--space-2);
}
.icon-cell {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
}
.icon-cell:hover {
  background: var(--bg-subtle);
}
.icon-cell code {
  font-size: var(--fs-caption);
  color: var(--text-placeholder);
}

/* —— 响应式：窄屏菜单转为顶部横向条 —— */
@media (max-width: 1100px) {
  .ds-layout {
    grid-template-columns: 1fr;
  }
  .ds-menu {
    flex-direction: row;
    flex-wrap: wrap;
    z-index: 10;
  }
  .triple-grid,
  .form-grid,
  .pair-grid {
    grid-template-columns: 1fr;
  }
}
</style>
