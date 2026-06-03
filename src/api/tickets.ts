/* ============================================================
   工单相关 API（指向 mock，返回 Promise + 模拟延迟）
   ============================================================ */
import { delay } from '@/utils/delay'
import {
  TICKETS, MESSAGES, DRAFTS, AI_SUMMARY, AI_KB,
} from '@/mock/data'
import type { Ticket, Message, AiDraft, KbArticle, TableQuery, PageResult } from '@/types'

/** 分页 + 多维筛选查询工单 */
export function fetchTickets(query: TableQuery): Promise<PageResult<Ticket>> {
  const { page, pageSize, status, priority, channel, keyword } = query
  const kw = (keyword || '').trim().toLowerCase()
  const filtered = TICKETS.filter(
    (t) =>
      (!status || t.status === status) &&
      (!priority || t.priority === priority) &&
      (!channel || t.ch === channel) &&
      (!kw || (t.title + t.cust + t.id).toLowerCase().includes(kw)),
  )
  const start = (page - 1) * pageSize
  return delay({ list: filtered.slice(start, start + pageSize), total: filtered.length })
}

/** 单条工单 */
export function fetchTicket(id: string): Promise<Ticket | undefined> {
  return delay(TICKETS.find((t) => t.id === id))
}

/** 对话消息 */
export function fetchMessages(_id: string): Promise<Message[]> {
  return delay([...MESSAGES])
}

/** AI：生成回复建议 */
export function generateDrafts(_id: string): Promise<AiDraft[]> {
  return delay([...DRAFTS], 700, 1100)
}

/** AI：总结对话 */
export function summarizeConversation(_id: string): Promise<string> {
  return delay(AI_SUMMARY, 600, 1000)
}

/** AI：推荐知识库文章 */
export function recommendArticles(_id: string): Promise<KbArticle[]> {
  return delay([...AI_KB], 500, 900)
}
