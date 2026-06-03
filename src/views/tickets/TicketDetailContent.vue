<script setup lang="ts">
/**
 * 工单详情内容：左 对话流+回复 / 中 客户工单信息(就地编辑) / 右 AI 辅助。
 * 被路由页与列表抽屉复用。移植自 TicketDetail.jsx。
 */
import { ref, nextTick, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchMessages, generateDrafts, summarizeConversation, recommendArticles } from '@/api/tickets'
import { avFor } from '@/constants/semantic'
import DsIcon from '@/components/base/DsIcon.vue'
import DsAvatar from '@/components/base/DsAvatar.vue'
import DsTag from '@/components/base/DsTag.vue'
import DsChannel from '@/components/base/DsChannel.vue'
import StatusSteps from '@/components/pro/StatusSteps.vue'
import type { Ticket, Message, AiDraft, KbArticle } from '@/types'

const props = defineProps<{ ticket: Ticket }>()
const emit = defineEmits<{ back: [] }>()

const reply = ref('')
const msgs = ref<Message[]>([])
const scrollRef = ref<HTMLElement | null>(null)

/* AI 面板状态：四态 —— 待触发 / 生成中 / 完成 / 失败 */
const drafts = ref<AiDraft[]>([])
const draftState = ref<'idle' | 'loading' | 'done' | 'error'>('idle')
const summary = ref('')
const summaryLoading = ref(false)
const kb = ref<KbArticle[]>([])

async function loadMessages() {
  msgs.value = await fetchMessages(props.ticket.id)
  scrollToBottom()
}
async function loadDrafts() {
  draftState.value = 'loading'
  try {
    drafts.value = await generateDrafts(props.ticket.id)
    draftState.value = 'done'
  } catch {
    draftState.value = 'error'
  }
}
async function loadKb() {
  kb.value = await recommendArticles(props.ticket.id)
}

onMounted(async () => {
  await loadMessages()
  loadDrafts()
  loadKb()
})

function scrollToBottom() {
  nextTick(() => {
    if (scrollRef.value) scrollRef.value.scrollTop = scrollRef.value.scrollHeight
  })
}

function send() {
  if (!reply.value.trim()) return
  msgs.value.push({ who: 'agent', name: '周磊', time: '现在', text: reply.value })
  reply.value = ''
  scrollToBottom()
}
function onReplyKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    send()
  }
}
function adopt(text: string) {
  reply.value = text
  ElMessage.success('已填入回复框')
}
async function summarize() {
  summaryLoading.value = true
  summary.value = await summarizeConversation(props.ticket.id)
  summaryLoading.value = false
}
function resolveTicket() {
  ElMessage.success('工单已标记为已解决')
}
</script>

<template>
  <div class="content scroll-thin">
    <!-- header -->
    <div class="detail-top">
      <span class="back-btn" @click="emit('back')"><DsIcon name="arrow-left" :size="16" />返回列表</span>
      <span class="ds-num" style="font-weight: 700; color: var(--text-secondary)">#{{ ticket.id }}</span>
      <span class="detail-title">{{ ticket.title }}</span>
      <DsTag :priority="ticket.priority" />
      <DsTag :status="ticket.status" />
      <button class="btn btn-secondary btn-sm"><DsIcon name="user-plus" :size="15" />转交</button>
      <button class="btn btn-primary btn-sm" @click="resolveTicket"><DsIcon name="check" :size="15" />标记已解决</button>
    </div>

    <div class="card steps-card">
      <StatusSteps :current="2" />
    </div>

    <div class="detail-grid">
      <!-- conversation -->
      <div class="card conv">
        <div ref="scrollRef" class="conv-scroll scroll-thin">
          <div style="text-align: center">
            <span class="tag tag-neutral" style="height: 22px">今天 10:01</span>
          </div>
          <div v-for="(m, i) in msgs" :key="i" class="msg" :class="m.who">
            <DsAvatar :name="m.name" :color="m.who === 'agent' ? 'var(--chart-4)' : avFor(m.name)" :size="32" />
            <div class="msg-body">
              <div class="msg-meta"><span>{{ m.name }}</span><span>{{ m.time }}</span></div>
              <div class="bubble">{{ m.text }}</div>
            </div>
          </div>
        </div>
        <div class="conv-reply">
          <div class="reply-box">
            <textarea
              v-model="reply"
              placeholder="输入回复内容，按 Enter 发送…"
              @keydown="onReplyKeydown"
            />
            <div class="reply-tools">
              <button class="icon-btn" style="width: 32px; height: 32px" title="表情"><DsIcon name="smile" :size="18" /></button>
              <button class="icon-btn" style="width: 32px; height: 32px" title="附件"><DsIcon name="paperclip" :size="18" /></button>
              <button class="icon-btn" style="width: 32px; height: 32px" title="知识库"><DsIcon name="book-open" :size="18" /></button>
              <button class="icon-btn" style="width: 32px; height: 32px" title="快捷回复"><DsIcon name="zap" :size="18" /></button>
              <div class="spacer" />
              <button class="btn btn-primary btn-sm" @click="send"><DsIcon name="send" :size="15" />发送</button>
            </div>
          </div>
        </div>
      </div>

      <!-- info -->
      <div class="card info-card">
        <div class="cust-head">
          <DsAvatar :name="ticket.cust" :color="avFor(ticket.cust)" :size="46" />
          <div>
            <div class="cust-name">{{ ticket.cust }}</div>
            <div class="cust-meta">VIP 客户 · 注册 2 年</div>
          </div>
        </div>
        <div style="display: flex; gap: 8px; margin-bottom: 4px">
          <DsTag square cls="tag-primary">VIP</DsTag>
          <DsTag square cls="tag-success">已实名</DsTag>
        </div>

        <div class="info-section">
          <div class="info-row"><span class="info-key">联系电话</span><span class="info-val ds-num">138****6420</span></div>
          <div class="info-row"><span class="info-key">邮箱</span><span class="info-val" style="font-size: 13px">lin****@qq.com</span></div>
          <div class="info-row"><span class="info-key">历史工单</span><span class="info-val ds-num">14 单</span></div>
          <div class="info-row"><span class="info-key">满意度</span><span class="info-val" style="color: var(--color-warning)">★★★★★</span></div>
        </div>

        <div class="info-section">
          <div class="info-row" style="margin-bottom: 2px">
            <span class="panel-title" style="font-size: 14px">工单信息</span>
            <span class="info-edit"><DsIcon name="pencil" :size="14" /> 编辑</span>
          </div>
          <div class="info-row"><span class="info-key">优先级</span><span class="info-val"><DsTag :priority="ticket.priority" /></span></div>
          <div class="info-row"><span class="info-key">状态</span><span class="info-val"><DsTag :status="ticket.status" /></span></div>
          <div class="info-row"><span class="info-key">渠道</span><span class="info-val"><DsChannel :ch="ticket.ch" /></span></div>
          <div class="info-row">
            <span class="info-key">负责人</span>
            <span class="info-val"><DsAvatar name="周" color="var(--chart-4)" :size="22" />周磊</span>
          </div>
          <div class="info-row"><span class="info-key">分类</span><span class="info-val">{{ ticket.category }}</span></div>
          <div class="info-row">
            <span class="info-key">SLA 剩余</span>
            <span class="info-val ds-num" style="color: var(--color-warning)">{{ ticket.slaState !== 'done' ? ticket.sla : '—' }}</span>
          </div>
          <div class="info-row"><span class="info-key">创建时间</span><span class="info-val ds-num" style="font-size: 13px">{{ ticket.createdAt }}</span></div>
        </div>
      </div>

      <!-- AI panel -->
      <div class="card ai-card">
        <div class="ai-head">
          <span class="ai-spark"><DsIcon name="sparkles" :size="17" /></span>
          <span class="ai-title">AI 辅助</span>
          <button class="icon-btn" style="width: 30px; height: 30px; margin-left: auto" title="重新生成" @click="loadDrafts">
            <DsIcon name="refresh-cw" :size="18" />
          </button>
        </div>
        <div class="ai-body scroll-thin">
          <div class="ai-block-label"><DsIcon name="wand-2" :size="15" />生成回复建议</div>

          <div v-if="draftState === 'loading'" class="ai-loading">
            <DsIcon name="loader" :size="18" class="spin" /> 正在基于对话生成…
          </div>
          <div v-else-if="draftState === 'error'" class="ai-error">
            <span>生成失败，请重试。</span>
            <button class="btn btn-secondary btn-sm" @click="loadDrafts"><DsIcon name="refresh-cw" :size="14" />重试</button>
          </div>
          <template v-else>
            <div v-for="(d, i) in drafts" :key="i" class="draft">
              <div class="draft-tag">{{ d.tag }}</div>
              <div class="draft-text">{{ d.text }}</div>
              <div class="draft-foot">
                <button class="btn btn-primary btn-sm" @click="adopt(d.text)"><DsIcon name="corner-down-left" :size="14" />采用</button>
                <button class="btn btn-secondary btn-sm"><DsIcon name="copy" :size="14" />复制</button>
              </div>
            </div>
          </template>

          <div class="ai-sep" />

          <div class="ai-block-label"><DsIcon name="text" :size="15" />总结对话</div>
          <div v-if="summaryLoading" class="ai-loading"><DsIcon name="loader" :size="18" class="spin" /> 正在总结…</div>
          <div v-else-if="summary" class="draft" style="background: var(--bg-subtle); border-color: transparent">
            <div class="draft-text">{{ summary }}</div>
          </div>
          <button v-else class="btn btn-secondary btn-sm" style="width: 100%" @click="summarize">
            <DsIcon name="sparkles" :size="14" />一键总结对话
          </button>

          <div class="ai-sep" />

          <div class="ai-block-label"><DsIcon name="book-open" :size="15" />推荐知识库文章</div>
          <div v-for="k in kb" :key="k.id" class="kb-item">
            <span class="kb-ic"><DsIcon name="file-text" :size="16" /></span>
            <div>
              <div class="kb-title">{{ k.title }}</div>
              <div class="kb-meta">{{ k.category }} · 匹配度 {{ k.matched }}%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  height: 100%;
}
.detail-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ai-body {
  max-height: calc(100vh - 60px - 48px - 200px);
  overflow-y: auto;
}
.ai-sep {
  height: 1px;
  background: var(--divider);
  margin: 4px 0;
}
.ai-loading {
  padding: 20px 0;
  text-align: center;
  color: var(--text-placeholder);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.ai-error {
  padding: 16px 0;
  text-align: center;
  color: var(--text-secondary);
  font-size: 13px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.spin {
  animation: spin 0.9s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
