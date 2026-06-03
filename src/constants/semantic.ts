/* ============================================================
   语义约定 — 唯一事实来源
   对齐 deskflow-design-system/ui_kits/console/Shared.jsx
   优先级 / 状态 / 渠道 / SLA 的颜色与文案全局绑定，禁止各页临时改。
   见 docs/component-inventory.md §4。
   ============================================================ */
import type { TicketStatus, TicketPriority, Channel, SlaState } from '@/types'

export const STATUS: Record<TicketStatus, { label: string; cls: string }> = {
  pending: { label: '待处理', cls: 'tag-warning' },
  working: { label: '处理中', cls: 'tag-primary' },
  waiting: { label: '待回复', cls: 'tag-info' },
  resolved: { label: '已解决', cls: 'tag-success' },
  closed: { label: '已关闭', cls: 'tag-neutral' },
}

export const PRIORITY: Record<TicketPriority, { label: string; cls: string }> = {
  urgent: { label: '紧急', cls: 'tag-danger' },
  high: { label: '高', cls: 'tag-warning' },
  medium: { label: '中', cls: 'tag-info' },
  low: { label: '低', cls: 'tag-neutral' },
}

export const CHANNEL: Record<Channel, { label: string; icon: string; color: string }> = {
  online: { label: '在线', icon: 'message-circle', color: 'var(--chart-channel-online)' },
  email: { label: '邮件', icon: 'mail', color: 'var(--chart-channel-email)' },
  phone: { label: '电话', icon: 'phone', color: 'var(--chart-channel-phone)' },
}

/** SLA 倒计时颜色：超时红 / 临近橙 / 正常绿 / 完结灰 */
export function slaColor(state: SlaState): string {
  switch (state) {
    case 'bad':
      return 'var(--color-danger)'
    case 'warn':
      return 'var(--color-warning)'
    case 'ok':
      return 'var(--color-success)'
    default:
      return 'var(--text-secondary)'
  }
}

/** 头像取色（按名字哈希到分类色板，保持稳定） */
const AV = [
  'var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)',
  'var(--chart-5)', 'var(--chart-6)', 'var(--chart-7)', 'var(--chart-8)',
]
export function avFor(name: string): string {
  let h = 0
  for (const c of name) h += c.charCodeAt(0)
  return AV[h % AV.length]
}

/** 下拉筛选项（带语义圆点） */
export const STATUS_OPTIONS = [
  { value: '', label: '全部状态' },
  { value: 'pending', label: '待处理', dot: 'var(--color-warning)' },
  { value: 'working', label: '处理中', dot: 'var(--color-primary)' },
  { value: 'waiting', label: '待回复', dot: 'var(--color-info)' },
  { value: 'resolved', label: '已解决', dot: 'var(--color-success)' },
  { value: 'closed', label: '已关闭', dot: 'var(--text-placeholder)' },
]
export const PRIORITY_OPTIONS = [
  { value: '', label: '全部优先级' },
  { value: 'urgent', label: '紧急', dot: 'var(--color-danger)' },
  { value: 'high', label: '高', dot: 'var(--color-warning)' },
  { value: 'medium', label: '中', dot: 'var(--color-info)' },
  { value: 'low', label: '低', dot: 'var(--text-placeholder)' },
]
export const CHANNEL_OPTIONS = [
  { value: '', label: '全部渠道' },
  { value: 'online', label: '在线', dot: 'var(--chart-channel-online)' },
  { value: 'email', label: '邮件', dot: 'var(--chart-channel-email)' },
  { value: 'phone', label: '电话', dot: 'var(--chart-channel-phone)' },
]
