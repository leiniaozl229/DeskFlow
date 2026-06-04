<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchMembers } from '@/api/dashboard'
import PageContainer from '@/components/pro/PageContainer.vue'
import ProTable, { type ProColumn } from '@/components/pro/ProTable.vue'
import ProForm, { type FormField } from '@/components/pro/ProForm.vue'
import DsIcon from '@/components/base/DsIcon.vue'
import DsAvatar from '@/components/base/DsAvatar.vue'
import { avFor } from '@/constants/semantic'
import type { Member, PageResult } from '@/types'

const tab = ref('members')

/* —— 成员管理 —— */
const memberColumns: ProColumn[] = [
  { key: 'name', title: '成员' },
  { key: 'role', title: '角色' },
  { key: 'email', title: '邮箱' },
  { key: 'status', title: '状态' },
  { key: 'handled', title: '累计处理', align: 'right' },
  { key: 'actions', title: '操作', width: 100 },
]
async function membersRequest(query: { page: number; pageSize: number }): Promise<PageResult<Member>> {
  const all = await fetchMembers()
  const start = (query.page - 1) * query.pageSize
  return { list: all.slice(start, start + query.pageSize), total: all.length }
}
const STATUS_MAP: Record<Member['status'], { label: string; cls: string }> = {
  online: { label: '在线', cls: 'tag-success' },
  busy: { label: '忙碌', cls: 'tag-warning' },
  offline: { label: '离线', cls: 'tag-neutral' },
}

/* 编辑成员（表单 → dialog） */
const dialogOpen = ref(false)
const memberForm = reactive<Record<string, unknown>>({ name: '', role: '', email: '' })
const formRef = ref<InstanceType<typeof ProForm> | null>(null)
const memberSchema: FormField[] = [
  { prop: 'name', label: '姓名', required: true, span: 12 },
  { prop: 'role', label: '角色', type: 'select', required: true, span: 12, options: [
    { label: '客服坐席', value: '客服坐席' },
    { label: '高级客服坐席', value: '高级客服坐席' },
    { label: '客服主管', value: '客服主管' },
  ] },
  { prop: 'email', label: '邮箱', required: true },
]
function editMember(m: Member) {
  Object.assign(memberForm, { name: m.name, role: m.role, email: m.email })
  dialogOpen.value = true
}
async function saveMember() {
  if (!(await formRef.value?.validate())) return
  dialogOpen.value = false
  ElMessage.success('成员信息已保存')
}

/* —— SLA 规则 —— */
const slaForm = reactive<Record<string, unknown>>({
  urgent: 2, high: 4, medium: 8, low: 24, autoEscalate: true,
})
const slaSchema: FormField[] = [
  { prop: 'urgent', label: '紧急工单响应时限（小时）', type: 'number', span: 12 },
  { prop: 'high', label: '高优先级响应时限（小时）', type: 'number', span: 12 },
  { prop: 'medium', label: '中优先级响应时限（小时）', type: 'number', span: 12 },
  { prop: 'low', label: '低优先级响应时限（小时）', type: 'number', span: 12 },
  { prop: 'autoEscalate', label: '超时自动升级', type: 'switch' },
]
function saveSla() {
  ElMessage.success('SLA 规则已更新')
}

/* —— 标签管理 —— */
const tags = ref(['支付问题', '退款售后', '账号问题', '物流配送', '发票问题', '会员服务', '营销活动', '售前咨询', '订单变更'])
const newTag = ref('')
function addTag() {
  const v = newTag.value.trim()
  if (!v) return
  if (tags.value.includes(v)) return ElMessage.warning('标签已存在')
  tags.value.push(v)
  newTag.value = ''
}
function removeTag(t: string) {
  tags.value = tags.value.filter((x) => x !== t)
}
</script>

<template>
  <PageContainer title="系统设置" subtitle="成员、SLA 规则与标签管理">
    <el-tabs v-model="tab" class="settings-tabs">
      <!-- 成员管理 -->
      <el-tab-pane label="成员管理" name="members">
        <ProTable :columns="memberColumns" :request="membersRequest">
          <template #cell-name="{ row }">
            <div class="cell-cust">
              <DsAvatar :name="row.name" :color="avFor(row.name)" :size="28" /><span style="font-weight: var(--fw-semibold)">{{ row.name }}</span>
            </div>
          </template>
          <template #cell-status="{ row }">
            <span class="tag" :class="STATUS_MAP[row.status as Member['status']].cls">
              <span class="dot" />{{ STATUS_MAP[row.status as Member['status']].label }}
            </span>
          </template>
          <template #cell-handled="{ row }"><span class="ds-num" style="font-weight: var(--fw-bold)">{{ row.handled }}</span></template>
          <template #cell-actions="{ row }">
            <button class="btn btn-text btn-sm" @click.stop="editMember(row)"><DsIcon name="pencil" :size="14" />编辑</button>
          </template>
        </ProTable>
      </el-tab-pane>

      <!-- SLA 规则 -->
      <el-tab-pane label="SLA 规则" name="sla">
        <div class="card card-pad" style="max-width: 680px">
          <ProForm v-model="slaForm" :schema="slaSchema" />
          <div style="margin-top: var(--space-2)">
            <button class="btn btn-primary" @click="saveSla"><DsIcon name="check" :size="16" />保存规则</button>
          </div>
        </div>
      </el-tab-pane>

      <!-- 标签管理 -->
      <el-tab-pane label="标签管理" name="tags">
        <div class="card card-pad" style="max-width: 680px">
          <div class="tag-pool">
            <span v-for="t in tags" :key="t" class="tag tag-primary tag-edit">
              {{ t }}
              <DsIcon name="x" :size="13" class="tag-x" @click="removeTag(t)" />
            </span>
          </div>
          <div class="tag-add">
            <label class="input" style="width: 240px">
              <input v-model="newTag" placeholder="输入新标签名" @keydown.enter="addTag" />
            </label>
            <button class="btn btn-secondary" @click="addTag"><DsIcon name="plus" :size="16" />添加</button>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 编辑成员对话框（表单 → dialog） -->
    <el-dialog v-model="dialogOpen" title="编辑成员" width="520px">
      <ProForm ref="formRef" v-model="memberForm" :schema="memberSchema" />
      <template #footer>
        <button class="btn btn-secondary" @click="dialogOpen = false">取消</button>
        <button class="btn btn-primary" @click="saveMember">保存</button>
      </template>
    </el-dialog>
  </PageContainer>
</template>

<style scoped>
.settings-tabs {
  margin-top: -8px;
}
/* Element 的 tabs 内容区默认 overflow:hidden，会裁掉卡片的柔和阴影；放开它 */
.settings-tabs :deep(.el-tabs__content) {
  overflow: visible;
}
.tag-pool {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-5);
}
.tag-edit {
  height: 28px;
  gap: var(--space-2);
}
.tag-x {
  cursor: pointer;
  opacity: 0.6;
}
.tag-x:hover {
  opacity: 1;
}
.tag-add {
  display: flex;
  gap: var(--space-3);
  align-items: center;
}
:deep(.el-dialog__footer) {
  display: flex;
  gap: var(--space-3);
  justify-content: flex-end;
}
</style>
