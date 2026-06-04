<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchTickets } from '@/api/tickets'
import { STATUS_OPTIONS, PRIORITY_OPTIONS, CHANNEL_OPTIONS, slaColor, avFor } from '@/constants/semantic'
import PageContainer from '@/components/pro/PageContainer.vue'
import ProTable, { type ProColumn } from '@/components/pro/ProTable.vue'
import DsIcon from '@/components/base/DsIcon.vue'
import DsAvatar from '@/components/base/DsAvatar.vue'
import DsTag from '@/components/base/DsTag.vue'
import DsChannel from '@/components/base/DsChannel.vue'
import DsSelect from '@/components/base/DsSelect.vue'
import TicketDetailContent from './TicketDetailContent.vue'
import type { Ticket, PageResult, TableQuery } from '@/types'

const filters = reactive({ status: '', priority: '', channel: '', keyword: '' })
const total = ref(0)
const subtitle = computed(() => `共 ${total.value} 条工单 · 实时同步`)

const columns: ProColumn[] = [
  { key: 'id', title: '工单号' },
  { key: 'title', title: '标题' },
  { key: 'cust', title: '客户' },
  { key: 'ch', title: '渠道' },
  { key: 'priority', title: '优先级' },
  { key: 'status', title: '状态' },
  { key: 'owner', title: '负责人' },
  { key: 'sla', title: 'SLA 倒计时' },
  { key: 'actions', title: '操作', width: 96 },
]

async function request(query: { page: number; pageSize: number } & Record<string, unknown>): Promise<PageResult<Ticket>> {
  const res = await fetchTickets(query as unknown as TableQuery)
  total.value = res.total
  return res
}

function reset() {
  filters.status = ''
  filters.priority = ''
  filters.channel = ''
  filters.keyword = ''
}

/* 详情抽屉（弹层规则：详情 → 抽屉） */
const drawerOpen = ref(false)
const current = ref<Ticket | null>(null)
function openTicket(t: Ticket) {
  current.value = t
  drawerOpen.value = true
}

function onBatch(action: string, clear: () => void) {
  ElMessage.success(`${action}成功`)
  clear()
}
</script>

<template>
  <PageContainer title="工单列表" :subtitle="subtitle">
    <template #actions>
      <button class="btn btn-secondary"><DsIcon name="download" :size="16" />导出</button>
      <button class="btn btn-primary"><DsIcon name="plus" :size="16" />新建工单</button>
    </template>

    <!-- 筛选栏 -->
    <div class="card filter-bar">
      <label class="input filter-search" style="width: 240px">
        <span class="input-affix"><DsIcon name="search" :size="18" /></span>
        <input v-model="filters.keyword" placeholder="搜索工单号、标题或客户" />
      </label>
      <DsSelect v-model="filters.status" :options="STATUS_OPTIONS" placeholder="状态" />
      <DsSelect v-model="filters.priority" :options="PRIORITY_OPTIONS" placeholder="优先级" />
      <DsSelect v-model="filters.channel" :options="CHANNEL_OPTIONS" placeholder="渠道" />
      <div class="spacer" />
      <button class="btn btn-text" @click="reset"><DsIcon name="rotate-ccw" :size="16" />重置</button>
    </div>

    <!-- 表格 -->
    <ProTable
      :columns="columns"
      :request="request"
      :params="filters"
      selectable
      @row-click="openTicket"
    >
      <template #batch="{ ids, clear }">
        <button class="btn btn-secondary btn-sm" @click="onBatch(`批量分配 ${ids.length} 项`, clear)">
          <DsIcon name="user-plus" :size="14" />批量分配
        </button>
        <button class="btn btn-secondary btn-sm" @click="onBatch('改优先级', clear)">
          <DsIcon name="tag" :size="14" />改优先级
        </button>
        <button class="btn btn-secondary btn-sm" @click="onBatch('标记已解决', clear)">
          <DsIcon name="check" :size="14" />标记已解决
        </button>
      </template>

      <template #cell-id="{ row }">
        <span class="ds-num" style="font-weight: var(--fw-semibold)">#{{ row.id }}</span>
      </template>
      <template #cell-title="{ row }">
        <span class="row-link" @click.stop="openTicket(row)">{{ row.title }}</span>
      </template>
      <template #cell-cust="{ row }">
        <div class="cell-cust">
          <DsAvatar :name="row.cust" :color="avFor(row.cust)" :size="28" /><span>{{ row.cust }}</span>
        </div>
      </template>
      <template #cell-ch="{ row }"><DsChannel :ch="row.ch" /></template>
      <template #cell-priority="{ row }"><DsTag :priority="row.priority" /></template>
      <template #cell-status="{ row }"><DsTag :status="row.status" /></template>
      <template #cell-owner="{ row }">
        <span :style="{ color: row.owner === '—' ? 'var(--text-placeholder)' : 'var(--text-primary)' }">{{ row.owner }}</span>
      </template>
      <template #cell-sla="{ row }">
        <span class="ds-num" style="font-weight: var(--fw-bold)" :style="{ color: slaColor(row.slaState) }">
          {{ row.slaState !== 'done' ? row.sla : '—' }}
        </span>
      </template>
      <template #cell-actions="{ row }">
        <div class="row-actions">
          <button class="icon-btn" style="width: 30px; height: 30px" title="查看" @click.stop="openTicket(row)"><DsIcon name="eye" :size="18" /></button>
          <button class="icon-btn" style="width: 30px; height: 30px" title="分配给我" @click.stop><DsIcon name="user-plus" :size="18" /></button>
          <button class="icon-btn" style="width: 30px; height: 30px" title="更多" @click.stop><DsIcon name="more-horizontal" :size="18" /></button>
        </div>
      </template>
    </ProTable>

    <!-- 详情抽屉 -->
    <el-drawer
      v-model="drawerOpen"
      direction="rtl"
      size="92%"
      :with-header="false"
      class="detail-drawer"
    >
      <TicketDetailContent v-if="current" :ticket="current" @back="drawerOpen = false" />
    </el-drawer>
  </PageContainer>
</template>
