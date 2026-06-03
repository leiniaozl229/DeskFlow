# DeskFlow Console — UI Kit

High-fidelity, interactive recreation of the **DeskFlow 智能客服工单中台** agent console. Built entirely on the root design tokens (`../../colors_and_type.css`, `../../components.css`) plus kit-specific shell styles (`console.css`).

## Run
Open `index.html`. It's a click-through prototype — no backend.

## What's interactive
- **Sidebar nav** — switch between 工作台 / 工单 views (其他项为占位)。
- **Theme toggle** (topbar moon/sun) — flips the whole app to dark mode via `data-theme`, proving every token has a dark counterpart.
- **Dashboard** — 5 指标卡 (含 sparkline + 环比箭头), 近7日趋势折线图 (新增 vs 已解决), 渠道占比环形图, 我的待办列表 (点击进入详情)。
- **Ticket list** — 筛选栏 (状态/优先级/渠道 下拉 + 搜索, 实时过滤), 行多选 → 批量操作条, 分页, 点击标题/查看进入详情。
- **Ticket detail** — 状态步骤条; 三栏: 对话流 (气泡 + 回复框, Enter 发送) | 客户与工单信息 (可编辑元数据) | AI 辅助面板 (生成回复建议草稿卡「采用」可回填回复框, 一键总结对话, 推荐知识库文章)。

## Files
| File | Role |
|---|---|
| `index.html` | App shell + view routing (React 18 + Babel inline JSX) |
| `console.css` | Shell styles: sidebar, topbar, metric cards, chat, AI panel, pagination |
| `Shared.jsx` | `Icon` (Lucide, React-safe), `Avatar`, `Tag`, `Channel`, mock `TICKETS`, status/priority/channel maps |
| `Chrome.jsx` | `Sidebar`, `Topbar`, `Select` (dropdown), `Checkbox` |
| `Charts.jsx` | `LineChart`, `DonutChart`, `Spark` — lightweight SVG using chart tokens |
| `Dashboard.jsx` | 工作台 view + `MetricCard` |
| `TicketList.jsx` | 工单列表 view |
| `TicketDetail.jsx` | 工单详情 view + `StatusSteps` |

## Conventions enforced (from the design system)
- 优先级: 紧急=danger / 高=warning / 中=info / 低=neutral
- 状态: 待处理=warning / 处理中=primary / 待回复=info / 已解决=success / 已关闭=neutral
- 渠道锁定配色: 在线=chart-1 蓝 / 邮件=chart-2 青 / 电话=chart-3 琥珀 (一致复用于环形图与表格)
- 详情用整页 + 步骤条; 表单弹层用 dialog, 信息查看用 drawer (约定见根 README)。

## Icons
[Lucide](https://lucide.dev) via CDN, stroke-width 1.8. Rendered through a React-safe `<Icon>` that injects into a stable span so Lucide's DOM replacement never fights React's reconciler.

## Notes / shortcuts
- Charts are hand-built lightweight SVG (not ECharts) so the kit stays dependency-light; in production map the same tokens onto ECharts' `color: [chart-1…8]`, `xAxis/splitLine` → auxiliary tokens.
- Only 10 mock tickets; pagination is cosmetic.
- 知识库 / 客户 / 报表 / 设置 nav items are placeholders (not in scope of the three requested screens).
