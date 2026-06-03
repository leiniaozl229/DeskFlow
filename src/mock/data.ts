/* ============================================================
   Mock 数据集 — 无真实后端
   前 10 条与设计稿一致，其余程序生成，凑足 50+ 以演示分页/筛选。
   ============================================================ */
import type {
  Ticket, Message, AiDraft, KbArticle, Member, DashboardMetric,
  TicketStatus, TicketPriority, Channel, SlaState,
} from '@/types'

/** 设计稿原始 10 条 */
const BASE: Ticket[] = [
  { id: 'T-20486', title: '付款成功但订单显示未支付，急需处理', cust: '林晓彤', ch: 'online', priority: 'urgent', status: 'working', owner: '周磊', sla: '02:14:30', slaState: 'warn', createdAt: '06-03 10:01', category: '支付问题' },
  { id: 'T-20485', title: '申请退款，商品与描述不符', cust: '陈宇航', ch: 'email', priority: 'high', status: 'waiting', owner: '孙倩', sla: '05:42:10', slaState: 'ok', createdAt: '06-03 09:48', category: '退款售后' },
  { id: 'T-20484', title: '无法登录账号，提示验证码错误', cust: '王梓萱', ch: 'phone', priority: 'medium', status: 'pending', owner: '—', sla: '已超时 00:42', slaState: 'bad', createdAt: '06-03 09:30', category: '账号问题' },
  { id: 'T-20483', title: '希望修改收货地址', cust: '刘子墨', ch: 'online', priority: 'low', status: 'resolved', owner: '周磊', sla: '—', slaState: 'done', createdAt: '06-03 09:12', category: '订单变更' },
  { id: 'T-20482', title: '优惠券无法叠加使用', cust: '赵欣怡', ch: 'email', priority: 'medium', status: 'working', owner: '孙倩', sla: '08:05:00', slaState: 'ok', createdAt: '06-03 08:55', category: '营销活动' },
  { id: 'T-20481', title: '物流信息长时间未更新', cust: '黄俊豪', ch: 'phone', priority: 'high', status: 'waiting', owner: '李娜', sla: '01:38:22', slaState: 'warn', createdAt: '06-03 08:40', category: '物流配送' },
  { id: 'T-20480', title: '发票抬头需要修改为公司', cust: '吴佳怡', ch: 'online', priority: 'low', status: 'resolved', owner: '李娜', sla: '—', slaState: 'done', createdAt: '06-03 08:22', category: '发票问题' },
  { id: 'T-20479', title: '会员权益未到账，付费已扣款', cust: '郑浩然', ch: 'email', priority: 'urgent', status: 'working', owner: '周磊', sla: '00:54:11', slaState: 'warn', createdAt: '06-03 08:05', category: '会员服务' },
  { id: 'T-20478', title: '咨询批量采购的价格政策', cust: '冯雅婷', ch: 'online', priority: 'medium', status: 'closed', owner: '孙倩', sla: '—', slaState: 'done', createdAt: '06-03 07:50', category: '售前咨询' },
  { id: 'T-20477', title: '下单后想取消订单', cust: '蒋雨泽', ch: 'phone', priority: 'low', status: 'closed', owner: '李娜', sla: '—', slaState: 'done', createdAt: '06-03 07:30', category: '订单变更' },
]

const TITLES = [
  '商品收到后有破损，要求换货', '支付页面一直加载无法完成', '会员到期提醒未收到',
  '客服热线长时间无人接听', '申请开具增值税专用发票', '账户余额显示异常',
  '促销活动规则咨询', '退货运费谁来承担', '修改绑定的手机号', '订单合并发货请求',
  '收到的赠品与活动不符', 'APP 闪退无法下单', '优惠码提示已失效', '查询历史订单记录',
  '商品缺货何时补货', '物流签收但未收到货', '密码重置邮件未送达', '发票金额开错需重开',
  '会员升级权益咨询', '批量导出订单数据',
]
const CUSTS = ['孙莉', '何天宇', '罗诗涵', '高梓豪', '梁艺璇', '宋承恩', '唐梦琪', '许嘉树', '邓子轩', '曹清雅', '彭浩宇', '袁若曦', '苏明哲', '潘嘉怡', '蔡宇宁']
const OWNERS = ['周磊', '孙倩', '李娜', '王浩', '陈静', '—']
const CATS = ['支付问题', '退款售后', '账号问题', '物流配送', '发票问题', '会员服务', '营销活动', '售前咨询', '订单变更']
const STATUSES: TicketStatus[] = ['pending', 'working', 'waiting', 'resolved', 'closed']
const PRIORITIES: TicketPriority[] = ['urgent', 'high', 'medium', 'low']
const CHANNELS: Channel[] = ['online', 'email', 'phone']

/** 确定性伪随机（避免每次刷新数据跳动） */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
}
const rand = rng(20486)
const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)]
const pad = (n: number) => String(n).padStart(2, '0')

function makeSla(status: TicketStatus): { sla: string; slaState: SlaState } {
  if (status === 'resolved' || status === 'closed') return { sla: '—', slaState: 'done' }
  const r = rand()
  if (r < 0.18) return { sla: `已超时 ${pad(Math.floor(rand() * 5))}:${pad(Math.floor(rand() * 60))}`, slaState: 'bad' }
  const h = Math.floor(rand() * 9)
  const sla = `${pad(h)}:${pad(Math.floor(rand() * 60))}:${pad(Math.floor(rand() * 60))}`
  return { sla, slaState: h < 3 ? 'warn' : 'ok' }
}

const GENERATED: Ticket[] = Array.from({ length: 48 }, (_, i) => {
  const status = pick(STATUSES)
  const { sla, slaState } = makeSla(status)
  const owner = status === 'pending' ? '—' : pick(OWNERS.filter((o) => o !== '—'))
  const min = 30 - Math.floor(i / 3)
  return {
    id: `T-${20476 - i}`,
    title: pick(TITLES),
    cust: pick(CUSTS),
    ch: pick(CHANNELS),
    priority: pick(PRIORITIES),
    status,
    owner,
    sla,
    slaState,
    createdAt: `06-0${2 - Math.floor(i / 30)} ${pad(7 + (i % 12))}:${pad((min + 60) % 60)}`,
    category: pick(CATS),
  }
})

export const TICKETS: Ticket[] = [...BASE, ...GENERATED]

/** 工单详情：对话流（演示用，固定一套） */
export const MESSAGES: Message[] = [
  { who: 'cust', name: '林晓彤', time: '10:01', text: '你好，我刚才用微信支付下单，钱已经扣了，但订单状态还是显示「未支付」，这是怎么回事？' },
  { who: 'agent', name: '周磊', time: '10:03', text: '您好，很抱歉给您带来不便。我帮您核实一下，请提供一下订单号好吗？' },
  { who: 'cust', name: '林晓彤', time: '10:04', text: '订单号是 8869203145，麻烦尽快，我急着发货。' },
  { who: 'agent', name: '周磊', time: '10:06', text: '好的，已经查到这笔订单，支付确实成功了，可能是回调延迟。我现在为您手动同步状态。' },
  { who: 'cust', name: '林晓彤', time: '10:09', text: '好的，那大概多久能恢复正常？' },
]

/** AI 回复草稿 */
export const DRAFTS: AiDraft[] = [
  { tag: '推荐 · 安抚 + 解决', text: '您好，已为您核实，款项支付成功，是系统回调延迟导致状态未更新。我已手动为您同步，预计 1–2 分钟内订单状态将恢复正常，请您稍候，给您带来的不便我们深表歉意。' },
  { tag: '简洁版', text: '已确认支付成功，系统正在同步订单状态，约 2 分钟内恢复，感谢您的耐心等待。' },
  { tag: '附补偿', text: '已为您手动同步订单状态，稍后即可恢复。为表歉意，已向您账户发放 ¥10 无门槛优惠券，请注意查收。' },
]

export const AI_SUMMARY =
  '客户付款成功但订单显示未支付，疑似支付回调延迟。坐席已核实订单 8869203145 支付状态正常，正在手动同步，预计 1–2 分钟恢复。客户较为着急，需尽快确认结果。'

export const AI_KB: KbArticle[] = [
  { id: 'K-101', title: '支付成功但订单未更新怎么办', category: '支付问题', updatedAt: '05-28', cited: 312, matched: 96 },
  { id: 'K-102', title: '手动同步订单状态操作指南', category: '操作手册', updatedAt: '05-20', cited: 188, matched: 91 },
  { id: 'K-103', title: '微信支付回调延迟说明', category: '技术说明', updatedAt: '04-30', cited: 96, matched: 84 },
]

/** 知识库列表 */
export const KB_ARTICLES: KbArticle[] = [
  { id: 'K-101', title: '支付成功但订单未更新怎么办', category: '支付问题', updatedAt: '2026-05-28', cited: 312 },
  { id: 'K-102', title: '手动同步订单状态操作指南', category: '操作手册', updatedAt: '2026-05-20', cited: 188 },
  { id: 'K-103', title: '微信支付回调延迟说明', category: '技术说明', updatedAt: '2026-04-30', cited: 96 },
  { id: 'K-104', title: '退款流程与到账时间说明', category: '退款售后', updatedAt: '2026-05-15', cited: 245 },
  { id: 'K-105', title: '如何修改已下单的收货地址', category: '订单变更', updatedAt: '2026-05-10', cited: 173 },
  { id: 'K-106', title: '优惠券使用规则与叠加限制', category: '营销活动', updatedAt: '2026-05-22', cited: 209 },
  { id: 'K-107', title: '会员权益清单与开通指引', category: '会员服务', updatedAt: '2026-05-08', cited: 134 },
  { id: 'K-108', title: '增值税发票开具与换开', category: '发票问题', updatedAt: '2026-04-25', cited: 88 },
]

/** 团队成员 */
export const MEMBERS: Member[] = [
  { id: 'U-01', name: '周磊', role: '高级客服坐席', email: 'zhoulei@deskflow.cn', status: 'online', handled: 1284 },
  { id: 'U-02', name: '孙倩', role: '客服坐席', email: 'sunqian@deskflow.cn', status: 'busy', handled: 1056 },
  { id: 'U-03', name: '李娜', role: '客服坐席', email: 'lina@deskflow.cn', status: 'online', handled: 982 },
  { id: 'U-04', name: '王浩', role: '客服主管', email: 'wanghao@deskflow.cn', status: 'online', handled: 640 },
  { id: 'U-05', name: '陈静', role: '客服坐席', email: 'chenjing@deskflow.cn', status: 'offline', handled: 871 },
]

/** 工作台指标卡 */
export const METRICS: DashboardMetric[] = [
  { key: 'new', glyph: 'plus-circle', glyphBg: 'var(--color-primary-bg)', glyphColor: 'var(--color-primary)', label: '今日新增工单', value: '86', delta: '12%', deltaDir: 'up', deltaNote: '环比昨日', spark: [62, 78, 71, 95, 88, 54, 86], sparkColor: 'var(--chart-1)' },
  { key: 'pending', glyph: 'inbox', glyphBg: 'var(--color-warning-bg)', glyphColor: 'var(--color-warning)', label: '待处理', value: '128', delta: '8%', deltaDir: 'bad', deltaNote: '环比昨日', spark: [40, 52, 48, 61, 58, 70, 74], sparkColor: 'var(--chart-3)' },
  { key: 'resolved', glyph: 'check-circle-2', glyphBg: 'var(--color-success-bg)', glyphColor: 'var(--color-success)', label: '今日已解决', value: '73', delta: '15%', deltaDir: 'up', deltaNote: '环比昨日', spark: [55, 70, 68, 82, 90, 60, 79], sparkColor: 'var(--chart-7)' },
  { key: 'resp', glyph: 'timer', glyphBg: 'var(--color-info-bg)', glyphColor: 'var(--color-info)', label: '平均响应时长', value: '2m14s', delta: '6%', deltaDir: 'down', deltaNote: '更快了', spark: [180, 165, 158, 150, 142, 138, 134], sparkColor: 'var(--chart-6)' },
  { key: 'sla', glyph: 'shield-check', glyphBg: 'var(--color-success-bg)', glyphColor: 'var(--color-success)', label: 'SLA 达成率', value: '98.6', unit: '%', delta: '1.2%', deltaDir: 'up', deltaNote: '环比', spark: [96, 97, 96.5, 98, 97.5, 98.2, 98.6], sparkColor: 'var(--chart-7)' },
]

/** 7 日趋势 */
export const TREND = {
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  created: [62, 78, 71, 95, 88, 54, 86],
  resolved: [55, 70, 68, 82, 90, 60, 79],
}

/** 渠道占比 */
export const CHANNEL_DIST = [
  { label: '在线', value: 642, color: 'var(--chart-channel-online)' },
  { label: '邮件', value: 318, color: 'var(--chart-channel-email)' },
  { label: '电话', value: 196, color: 'var(--chart-channel-phone)' },
]
