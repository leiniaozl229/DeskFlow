/* ============================================================
   全局业务类型
   语义枚举与 deskflow-design-system 的 STATUS/PRIORITY/CHANNEL 对齐。
   ============================================================ */

/** 工单状态 */
export type TicketStatus = 'pending' | 'working' | 'waiting' | 'resolved' | 'closed'

/** 工单优先级 */
export type TicketPriority = 'urgent' | 'high' | 'medium' | 'low'

/** 接入渠道 */
export type Channel = 'online' | 'email' | 'phone'

/** SLA 倒计时状态：正常 / 临近超时 / 已超时 / 已完结 */
export type SlaState = 'ok' | 'warn' | 'bad' | 'done'

/** 工单 */
export interface Ticket {
  id: string
  title: string
  cust: string
  ch: Channel
  priority: TicketPriority
  status: TicketStatus
  owner: string
  sla: string
  slaState: SlaState
  createdAt: string
  category: string
}

/** 对话消息 */
export interface Message {
  who: 'cust' | 'agent'
  name: string
  time: string
  text: string
}

/** AI 回复草稿 */
export interface AiDraft {
  tag: string
  text: string
}

/** 知识库文章 */
export interface KbArticle {
  id: string
  title: string
  category: string
  updatedAt: string
  cited: number
  matched?: number
}

/** 团队成员 */
export interface Member {
  id: string
  name: string
  role: string
  email: string
  status: 'online' | 'busy' | 'offline'
  handled: number
}

/** 分页查询参数 */
export interface TableQuery {
  page: number
  pageSize: number
  status?: TicketStatus | ''
  priority?: TicketPriority | ''
  channel?: Channel | ''
  keyword?: string
}

/** 分页结果 */
export interface PageResult<T> {
  list: T[]
  total: number
}

/** 工作台指标 */
export interface DashboardMetric {
  key: string
  glyph: string
  glyphBg: string
  glyphColor: string
  label: string
  value: string
  unit?: string
  delta: string
  deltaDir: 'up' | 'down' | 'bad'
  deltaNote: string
  spark: number[]
  sparkColor: string
}
