# DeskFlow 组件清单 + 用法约定（Component Inventory）

> 用途：列出 Demo 涉及的所有组件、它们的**规范用法与唯一实现方式**，防止"同一种元素在不同页面长得不一样"。
> 配套阅读：`docs/design-guidelines.md`（设计意图）、`deskflow-design-system/components.css`（基础组件源样式）、`deskflow-design-system/ui_kits/console/`（高保真参考实现）、`CLAUDE.md`（Pro 封装规范）。
> 技术栈语境：Vue 3 `<script setup lang="ts">` + Element Plus（按 Pro 范式二次封装）+ SCSS/CSS 变量对接 token。
> 铁律：**一种 UI 元素 = 一个组件实现**。需要某元素时先查本清单，有就复用，没有才新建并登记到这里。

---

## 0. 组件分层

```
Element Plus 原生组件
        ↓ 二次封装（components/，统一样式与样板）
Pro 业务组件（ProTable / ProForm / StatCard / StatusTag / PageContainer / ChartCard …）
        ↓ 组合
页面（views/）—— 只关心 schema/columns/数据，不重复写样式逻辑
```

页面层**严禁**裸写 `el-table` / `el-form` 重复逻辑；表格走 `ProTable`、表单走 `ProForm`。所有视觉值来自 token，差异通过 token + 局部 SCSS 微调解决。

---

## 1. 基础组件（对应 `components.css`，已定样式，直接复用）

| 组件 | 类名 / 规范 | 关键约束 |
|---|---|---|
| **按钮 / 主** | `.btn .btn-primary` | 36px 高、`--radius-md`、蓝底白字；hover→`-hover`，active→`-active`+0.5px 下沉。一屏**只一个主按钮**。 |
| **按钮 / 次** | `.btn .btn-secondary` | 白底 + `--border-strong` 描边，hover 加灰填充。次操作用它。 |
| **按钮 / 文字** | `.btn .btn-text` | 透明、主色字、hover 主色浅底。表格行内操作、低权重操作用它。 |
| **按钮 / 危险** | `.btn .btn-danger` | 危险操作（删除、关闭工单）专用，hover 降亮度。 |
| **按钮尺寸** | `.btn-sm` / `.btn-lg` / `.btn-icon` | 默认 36px；工具栏可用 sm；图标按钮用 `.btn-icon`(36×36)。 |
| **输入框** | `.input` + `.field-label` | 38px、`--radius-md`、`--border-strong`→聚焦转主色+ring。搜索框用 `.input-search`（左 icon）。 |
| **下拉选择** | `.select-trigger` + `.select-menu` + `.select-option` | 触发器同输入样式；菜单 `--shadow-popover`；选中项 `--color-primary-bg`。 |
| **卡片** | `.card .card-pad` | 白底、`--radius-lg`、`--shadow-card`、无边框、24px 内边距。可交互加 `.card-hover`。 |
| **表格** | `.table`（可选 `.is-striped`） | 表头 `--gray-50` 44px，行 56px，行线 `--divider`，hover `--bg-subtle`。 |
| **标签/徽标** | `.tag` + `.tag-*` | 胶囊、24px、带前导 `.dot`、语义色 + `-bg` 浅底。见 §4 语义映射。 |
| **步骤条** | `.steps .step`（`.is-done`/`.is-active`） | done=绿节点，active=蓝节点+ring，未来=灰。工单状态流转用它。 |
| **头像** | `.avatar` | 圆形、彩色首字母（颜色取 `avFor(name)`）。无真实头像图。 |
| **分割线** | `.divider` | 1px `--divider`。 |
| **图标** | `.icon` / `<Icon name>` | Lucide，stroke 1.8，18–20px。 |

> 在 Vue 工程里，这些基础样式落进 `assets/styles`，并通过 `element.scss` 把 Element Plus 的 `--el-*` 变量映射到本 token，使原生 `el-button`/`el-input` 等自动获得本设计系统观感。参考实现见 `ui_kits/console/Shared.jsx` 的 `Tag`/`Channel`/`Avatar`/`Icon`。

---

## 2. Pro 业务组件（`components/`，必做的二次封装）

| 组件 | 职责 | 用法约定 |
|---|---|---|
| **`ProTable`** | `columns` 配置 + `request(mock)` 函数驱动的表格 | 内置筛选栏、分页、**加载/空/错误态**、批量操作插槽。工单列表、坐席排行、成员管理等所有表格都用它，**不在页面裸写 `el-table`**。 |
| **`ProForm`** | schema 驱动的 `el-form` | 统一校验、布局、字段间距(16px)。SLA 规则、成员编辑、新建工单都用它。 |
| **`PageContainer`** | 页面外壳 | 统一页头（标题 + 面包屑 + 右上操作区）+ 内容卡片留白。每个 `views/` 页面最外层都套它，保证页头一致。 |
| **`StatCard`** | 指标卡 | 标签 + 大数字(`.ds-metric`/等宽) + 环比 delta(语义色箭头) + 可选 icon/sparkline。工作台 5 张指标卡用同一个组件，不要逐张手写。 |
| **`StatusTag`** | 状态/优先级标签 | 封装 §4 的语义映射，**入参是枚举值**（如 `status="working"`），组件内部决定颜色文案。禁止页面自己拼 `.tag-*` class。 |
| **`ChartCard`** | 图表容器 | 卡片 + 标题 + 工具区(时间切换等) + ECharts 插槽。看板所有图表统一外观。 |
| **`Channel`** | 渠道标识 | 锁定 icon+色：在线/邮件/电话。见 `Shared.jsx`。 |
| **`EmptyState` / `ErrorState`**（建议补） | 统一空态/错误态 | 全产品共用一套空/错误视觉，被 `ProTable` 和各页内嵌复用。详见 §5。 |
| **`AiAssistPanel`** | 工单详情 AI 面板 | 生成回复建议/总结对话/推荐文章 + 四态（待触发/生成中/完成/失败）。Demo 演示亮点。 |

> 原则：**页面层只配置，不写样式样板**。任何在两个以上页面出现的结构，抽成组件登记到本表。

---

## 3. 弹层规则（绑定，不可自由发挥）

| 场景 | 用什么 | 规范 |
|---|---|---|
| **查看详情** | `el-drawer`（抽屉） | 从**右侧**滑入，左侧 `--radius-xl` 圆角，`--shadow-popover`，scrim 遮罩 `--bg-overlay`。工单详情用抽屉。 |
| **填写表单** | `el-dialog`（对话框） | **居中**，`--radius-xl`，scrim 遮罩。新建/编辑类表单用对话框。 |
| **轻反馈** | `ElMessage` / `ElNotification` | 操作成功/失败提示。**不用 `alert`**。 |
| **二次确认** | `ElMessageBox` | 危险操作（关闭/删除）前确认。 |

判断口诀：**详情→抽屉，表单→对话框**。不要详情用 dialog、表单用 drawer 来回混。

---

## 4. 语义约定（颜色映射 · 唯一事实来源）

> 这套映射全局绑定，表格 Tag、详情、图表必须一致。代码里以 `Shared.jsx` 的 `STATUS/PRIORITY/CHANNEL` 常量为准；新组件读这套枚举，不要临时改色。

### 工单优先级 → 颜色

| 优先级 | 枚举 | Tag class | 颜色 |
|---|---|---|---|
| 紧急 | `urgent` | `tag-danger` | 红 |
| 高 | `high` | `tag-warning` | 橙 |
| 中 | `medium` | `tag-info` | 青蓝 |
| 低 | `low` | `tag-neutral` | 灰 |

### 工单状态 → 颜色

| 状态 | 枚举 | Tag class | 颜色 / 含义 |
|---|---|---|---|
| 待处理 | `pending` | `tag-warning` | 橙，待人接手 |
| 处理中 | `working` | `tag-primary` | 蓝，进行中 |
| 待回复 | `waiting` | `tag-info` | 青蓝，等待客户 |
| 已解决 | `resolved` | `tag-success` | 绿 |
| 已关闭 | `closed` | `tag-neutral` | 灰 |

### 渠道 → 图标 + 锁定色

| 渠道 | 枚举 | 图标(Lucide) | 颜色 token |
|---|---|---|---|
| 在线 | `online` | `message-circle` | `--chart-channel-online`（蓝） |
| 邮件 | `email` | `mail` | `--chart-channel-email`（青绿） |
| 电话 | `phone` | `phone` | `--chart-channel-phone`（琥珀） |

### SLA 倒计时 → 颜色

| 状态 | 颜色 | 文案示例 |
|---|---|---|
| 正常 | `--color-success` / 次要灰 | `剩余 05:42:10` |
| 临近超时 | `--color-warning` | `剩余 02:14:30` |
| 已超时 | `--color-danger` | `已超时 00:42` |

> 实现参考 `Shared.jsx` 的 `slaColor(state)`：`bad→danger`、`warn→warning`、`ok→success`、`done→次要灰`。

---

## 5. 状态组件（空/加载/错误，统一一套）

中后台最容易在边角态失控。**全产品共用同一套视觉**，封装一次到处用（呼应 `docs/design-guidelines.md` §10）。

| 态 | 实现 | 要点 |
|---|---|---|
| **加载** | 骨架屏（列表/卡片）优先于 spinner；按钮内嵌 loading | mock 延迟 200–600ms 以便展示。 |
| **空** | `EmptyState`：弱化图标 + 引导文案 + 可选主操作 | 文案短而有引导，可用单个 emoji；居中。 |
| **错误** | `ErrorState`：说明 + 重试按钮 | 不甩锅、不用 emoji；配合 `ElMessage`。 |
| **禁用** | `[disabled]` / `.is-disabled` | 既定灰底样式，不靠降透明度。 |

`ProTable` 必须内置三态；页面内的非表格数据区（如图表卡、详情面板）也复用 `EmptyState`/`ErrorState`，不要每页重画。

---

## 6. 图表（ECharts，配色锁定）

通过 `ChartCard` 承载，配色只用 token，禁止自定义色值：

- **分类数据**（饼/环/多折线/多柱）：循环 `--chart-1 … --chart-8`。
- **单指标顺序**（热度/单色深浅）：`--chart-seq-1 … --chart-seq-6`。
- **语义**：`--chart-good`/`--chart-warn`/`--chart-bad`（= 成功/警告/危险）。
- **渠道维度**：锁定 `--chart-channel-online/email/phone`，与 §4 渠道色一致。
- **辅助元素**（弱化，不抢数据）：坐标轴 `--chart-axis`、网格 `--chart-grid`、刻度 `--chart-tick`、图例 `--chart-legend`、tooltip `--chart-tooltip-bg/text/border`。

同一维度（如"渠道""优先级"）在不同图表里**必须用同一颜色**，让读者跨图建立稳定映射。参考实现见 `ui_kits/console/Charts.jsx`。

---

## 7. 页面 → 组件映射速查（按 PRD）

| 页面 | 主要组件 |
|---|---|
| **工作台 Dashboard** | `PageContainer` + 5×`StatCard` + `ChartCard`(折线/环形) + `ProTable`(我的待办简表) |
| **工单列表 Tickets** | `PageContainer` + `ProTable`(筛选栏/分页/批量/三态) + `StatusTag` + `Channel` + SLA 倒计时 |
| **工单详情** | `el-drawer` 或独立页：左 对话气泡流 + 右 客户信息(就地编辑) + `AiAssistPanel` + 顶部 `.steps` 状态流转 |
| **数据看板 Analytics** | 多个 `ChartCard`（仪表/折线/柱/漏斗/饼）+ 排行 `ProTable` + 全局时间筛选器联动 |
| **知识库 Knowledge** | `ProTable`(文章列表) + 搜索 `.input-search` + 富文本详情 |
| **系统设置 Settings** | `ProTable`(成员) + `ProForm`(SLA 规则/标签) + `el-dialog` 编辑 |

---

## 7.1 设计系统预览页（活文档）

应用内 **`/design-system`**（侧栏「系统 → 设计系统」）是本清单的可视化版本：实时读取 CSS 变量值、随暗色主题切换，覆盖

- **Token**：品牌色 / 功能色 / 灰阶 / 文字·表面 / 间距 / 圆角 / 阴影 / 图表色（分类·顺序·语义·渠道）；
- **组件**：按钮、输入/下拉、标签、状态步骤条、头像、表格、StatCard、ChartCard、空/错误/骨架态、图标总览；
- **语义映射**：优先级 / 状态 / 渠道 / SLA 颜色表（直接渲染 `DsTag`/`DsChannel`，与 §4 一致）。

实现：`src/views/design-system/DesignSystemView.vue` + `src/components/devkit/ColorSwatch.vue`。改 token 后此页同步更新，可作为「设计 → 前端」对账面板。

---

## 8. 新增组件登记规范

新建任何复用组件时，**回到本文件补一行**：组件名、职责、用法约定。保持本清单是组件库的"目录"。若发现两个页面在重复同一段结构而本清单没有对应组件——这就是该抽组件的信号。
