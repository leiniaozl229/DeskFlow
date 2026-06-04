<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchKbArticles } from '@/api/dashboard'
import PageContainer from '@/components/pro/PageContainer.vue'
import ProTable, { type ProColumn } from '@/components/pro/ProTable.vue'
import DsIcon from '@/components/base/DsIcon.vue'
import type { KbArticle, PageResult } from '@/types'

const filters = reactive({ keyword: '' })

const columns: ProColumn[] = [
  { key: 'title', title: '文章标题' },
  { key: 'category', title: '分类' },
  { key: 'updatedAt', title: '更新时间' },
  { key: 'cited', title: '被引用', width: 120, align: 'right' },
]

async function request(query: { page: number; pageSize: number } & Record<string, unknown>): Promise<PageResult<KbArticle>> {
  const all = await fetchKbArticles((query.keyword as string) || '')
  const start = (query.page - 1) * query.pageSize
  return { list: all.slice(start, start + query.pageSize), total: all.length }
}
</script>

<template>
  <PageContainer title="知识库" subtitle="供 AI 引用的标准答案与操作手册">
    <template #actions>
      <button class="btn btn-primary" @click="ElMessage.info('演示环境，仅作展示')"><DsIcon name="plus" :size="16" />新建文章</button>
    </template>

    <div class="card filter-bar">
      <label class="input filter-search" style="width: 320px">
        <span class="input-affix"><DsIcon name="search" :size="18" /></span>
        <input v-model="filters.keyword" placeholder="搜索文章标题或分类" />
      </label>
    </div>

    <ProTable
      :columns="columns"
      :request="request"
      :params="filters"
      empty-title="未找到文章"
      empty-desc="换个关键词试试。"
    >
      <template #cell-title="{ row }">
        <div class="kb-row-title">
          <span class="kb-ic"><DsIcon name="file-text" :size="16" /></span>
          <span class="row-link" style="max-width: 420px">{{ row.title }}</span>
        </div>
      </template>
      <template #cell-category="{ row }">
        <span class="tag tag-neutral">{{ row.category }}</span>
      </template>
      <template #cell-cited="{ row }">
        <span class="ds-num" style="font-weight: var(--fw-bold)">{{ row.cited }}</span>
      </template>
    </ProTable>
  </PageContainer>
</template>

<style scoped>
.kb-row-title {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
</style>
