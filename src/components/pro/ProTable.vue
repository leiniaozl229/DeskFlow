<script setup lang="ts" generic="T extends Record<string, any>">
/**
 * ProTable —— columns 配置 + request 函数驱动。
 * 内置：加载(骨架) / 空 / 错误 三态、分页、可选批量操作。
 * 页面层只传 columns + request + params，不裸写 el-table。
 * 见 docs/component-inventory.md §2。
 */
import { ref, watch, computed, onMounted } from 'vue'
import DsIcon from '@/components/base/DsIcon.vue'
import DsCheckbox from '@/components/base/DsCheckbox.vue'
import EmptyState from './EmptyState.vue'
import ErrorState from './ErrorState.vue'
import type { PageResult } from '@/types'

export interface ProColumn {
  key: string
  title: string
  width?: number
  align?: 'left' | 'right' | 'center'
}

const props = withDefaults(
  defineProps<{
    columns: ProColumn[]
    request: (query: { page: number; pageSize: number } & Record<string, unknown>) => Promise<PageResult<T>>
    params?: Record<string, unknown>
    rowKey?: string
    pageSize?: number
    selectable?: boolean
    emptyTitle?: string
    emptyDesc?: string
  }>(),
  { rowKey: 'id', pageSize: 10, selectable: false, emptyTitle: '暂无工单', emptyDesc: '调整筛选条件，或新建一条工单试试。' },
)
const emit = defineEmits<{ rowClick: [T]; selectionChange: [string[]] }>()

const loading = ref(true)
const error = ref(false)
const rows = ref<T[]>([])
const total = ref(0)
const page = ref(1)
const selected = ref<Set<string>>(new Set())

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / props.pageSize)))
// 抹平 ref 解包对泛型 T 的影响，供模板按 T 使用
const displayRows = computed(() => rows.value as T[])

async function load() {
  loading.value = true
  error.value = false
  try {
    const res = await props.request({ page: page.value, pageSize: props.pageSize, ...(props.params || {}) })
    rows.value = res.list
    total.value = res.total
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

onMounted(load)

// 筛选变化 → 回到第 1 页并重载
watch(
  () => props.params,
  () => {
    page.value = 1
    clearSelection()
    load()
  },
  { deep: true },
)
watch(page, load)

function go(p: number) {
  if (p < 1 || p > totalPages.value || p === page.value) return
  page.value = p
}

/* 选择 */
const allOn = computed(() => rows.value.length > 0 && rows.value.every((r) => selected.value.has(r[props.rowKey])))
function toggle(id: string) {
  const s = new Set(selected.value)
  s.has(id) ? s.delete(id) : s.add(id)
  selected.value = s
  emit('selectionChange', [...s])
}
function toggleAll() {
  const s = new Set(selected.value)
  if (allOn.value) rows.value.forEach((r) => s.delete(r[props.rowKey]))
  else rows.value.forEach((r) => s.add(r[props.rowKey]))
  selected.value = s
  emit('selectionChange', [...s])
}
function clearSelection() {
  selected.value = new Set()
  emit('selectionChange', [])
}

/* 分页按钮序列（首页/邻近/末页 + 省略） */
const pages = computed(() => {
  const tp = totalPages.value
  const cur = page.value
  const out: (number | '...')[] = []
  const push = (n: number | '...') => out.push(n)
  if (tp <= 7) {
    for (let i = 1; i <= tp; i++) push(i)
  } else {
    push(1)
    if (cur > 3) push('...')
    for (let i = Math.max(2, cur - 1); i <= Math.min(tp - 1, cur + 1); i++) push(i)
    if (cur < tp - 2) push('...')
    push(tp)
  }
  return out
})

defineExpose({ reload: load, clearSelection })
</script>

<template>
  <!-- 批量操作条 -->
  <div v-if="selectable && selected.size > 0" class="batch-bar">
    <DsCheckbox :model-value="allOn" @toggle="toggleAll" />
    <span class="batch-count">已选 {{ selected.size }} 项</span>
    <div class="batch-actions">
      <slot name="batch" :ids="[...selected]" :clear="clearSelection" />
      <button class="btn btn-text btn-sm" @click="clearSelection">取消</button>
    </div>
  </div>

  <div class="card table-wrap">
    <table class="table">
      <thead>
        <tr>
          <th v-if="selectable" style="width: 44px">
            <DsCheckbox :model-value="allOn" @toggle="toggleAll" />
          </th>
          <th
            v-for="c in columns"
            :key="c.key"
            :style="{ width: c.width ? `${c.width}px` : undefined, textAlign: c.align || 'left' }"
          >
            {{ c.title }}
          </th>
        </tr>
      </thead>
      <tbody>
        <!-- 加载态：骨架行 -->
        <template v-if="loading">
          <tr v-for="n in pageSize" :key="`sk-${n}`" class="skeleton-row">
            <td v-if="selectable"><span class="sk sk-box" /></td>
            <td v-for="c in columns" :key="c.key"><span class="sk" :style="{ width: `${40 + ((n * 7 + c.key.length * 5) % 50)}%` }" /></td>
          </tr>
        </template>
        <!-- 数据行 -->
        <template v-else-if="!error && displayRows.length">
          <tr v-for="row in displayRows" :key="row[rowKey]" @click="emit('rowClick', row)" style="cursor: pointer">
            <td v-if="selectable" @click.stop>
              <DsCheckbox :model-value="selected.has(row[rowKey])" @toggle="toggle(row[rowKey])" />
            </td>
            <td v-for="c in columns" :key="c.key" :style="{ textAlign: c.align || 'left' }">
              <slot :name="`cell-${c.key}`" :row="row" :value="row[c.key]">{{ row[c.key] }}</slot>
            </td>
          </tr>
        </template>
      </tbody>
    </table>

    <!-- 空 / 错误态 -->
    <ErrorState v-if="error" @retry="load" />
    <EmptyState v-else-if="!loading && !displayRows.length" :title="emptyTitle" :desc="emptyDesc">
      <slot name="empty-action" />
    </EmptyState>

    <!-- 分页 -->
    <div v-if="!error && (displayRows.length || loading)" class="pagination">
      <span class="page-info">共 {{ total }} 条 · 每页 {{ pageSize }} 条</span>
      <div class="pager">
        <button :disabled="page <= 1" @click="go(page - 1)"><DsIcon name="chevron-left" :size="15" /></button>
        <button
          v-for="(p, i) in pages"
          :key="i"
          :class="{ on: p === page }"
          :disabled="p === '...'"
          @click="typeof p === 'number' && go(p)"
        >
          {{ p }}
        </button>
        <button :disabled="page >= totalPages" @click="go(page + 1)"><DsIcon name="chevron-right" :size="15" /></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sk {
  display: inline-block;
  height: 12px;
  width: 60%;
  border-radius: var(--radius-xs);
  background: linear-gradient(90deg, var(--bg-subtle) 25%, var(--gray-100) 37%, var(--bg-subtle) 63%);
  background-size: 400% 100%;
  animation: sk-shimmer 1.3s ease infinite;
}
.sk-box {
  width: 18px;
  height: 18px;
  border-radius: var(--radius-xs);
}
@keyframes sk-shimmer {
  0% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}
</style>
