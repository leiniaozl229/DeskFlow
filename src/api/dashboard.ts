/* ============================================================
   工作台 / 看板 / 知识库 / 团队 API（mock）
   ============================================================ */
import { delay } from '@/utils/delay'
import {
  METRICS, TREND, CHANNEL_DIST, TICKETS, KB_ARTICLES, MEMBERS,
} from '@/mock/data'
import type { DashboardMetric, Ticket, KbArticle, Member } from '@/types'

export interface DashboardData {
  metrics: DashboardMetric[]
  trend: typeof TREND
  channelDist: typeof CHANNEL_DIST
  todos: Ticket[]
}

export function fetchDashboard(): Promise<DashboardData> {
  const todos = TICKETS.filter((t) => ['working', 'pending', 'waiting'].includes(t.status)).slice(0, 6)
  return delay({ metrics: METRICS, trend: TREND, channelDist: CHANNEL_DIST, todos })
}

/** 看板：坐席处理量排行 */
export function fetchAgentRanking(): Promise<Member[]> {
  return delay([...MEMBERS].sort((a, b) => b.handled - a.handled))
}

export function fetchKbArticles(keyword = ''): Promise<KbArticle[]> {
  const kw = keyword.trim().toLowerCase()
  return delay(KB_ARTICLES.filter((a) => !kw || (a.title + a.category).toLowerCase().includes(kw)))
}

export function fetchMembers(): Promise<Member[]> {
  return delay([...MEMBERS])
}
