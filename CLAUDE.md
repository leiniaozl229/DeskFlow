# CLAUDE.md

> 本文件供 Claude Code 阅读，指导其在本仓库内搭建一个**高水准的 B 端中后台 Demo 前端**。
> 配套需求见 `PRD.md`（智能客服工单中台）。请在动手前通读本文件，并严格遵守其中的技术栈、目录、设计系统与对接约定。

---

## 1. 项目概述

- **产品**：智能客服工单中台（B 端中后台）
- **目的**：配合 Claude Design 完成的视觉稿，搭建可交互的演示 Demo
- **数据**：全部 Mock，无真实后端
- **质量基线**：视觉一致、组件完整、交互流畅，达到可对外演示水准

---

## 2. 技术栈（固定，不要替换）

| 类别 | 选型 | 说明 |
|---|---|---|
| 框架 | Vue 3（Composition API + `<script setup>`） | 全程使用 setup 语法糖 |
| 语言 | TypeScript（strict） | 禁止隐式 any |
| 构建 | Vite | 使用最新稳定版 |
| 组件库 | **Element Plus**（按 Element Pro 范式组织） | 见第 4 节 |
| 路由 | Vue Router 4 | 嵌套路由 + 布局 |
| 状态 | Pinia | 按模块拆 store |
| 样式 | SCSS + CSS 变量（对接 design token） | 见第 5 节 |
| 图表 | ECharts（`vue-echarts` 封装） | 看板用 |
| 请求 | Axios + Mock（`vite-plugin-mock` 或本地 mock 模块） | 统一封装 |
| 工具 | `@vueuse/core`、dayjs、lodash-es | 按需 |
| 规范 | ESLint + Prettier + Stylelint | 提交前格式化 |

> 安装命令示例：`pnpm create vite@latest . --template vue-ts`，随后按需安装上表依赖。优先使用 pnpm。

---

## 3. 目录结构

```
src/
├── api/                # 接口封装（指向 mock）
├── assets/             # 静态资源
│   └── styles/
│       ├── tokens.scss     # ⭐ Design Token（颜色/间距/字号/圆角/阴影）
│       ├── element.scss    # Element Plus 主题覆盖
│       └── global.scss     # 全局样式
├── components/         # 业务无关的通用组件（基于 Element Plus 二次封装）
│   ├── ProTable/           # 封装表格：列配置 + 筛选 + 分页 + 工具栏
│   ├── ProForm/            # 封装表单：schema 驱动
│   ├── StatCard/           # 指标卡
│   ├── StatusTag/          # 状态/优先级标签
│   ├── PageContainer/      # 页面容器（标题/面包屑/操作区）
│   └── ChartCard/          # 图表容器
├── layouts/            # 布局（侧边栏 + 顶栏 + 内容区）
│   └── BasicLayout.vue
├── views/              # 页面（对应 PRD 信息架构）
│   ├── dashboard/
│   ├── tickets/
│   │   ├── TicketList.vue
│   │   └── TicketDetail.vue
│   ├── analytics/
│   ├── knowledge/
│   └── settings/
├── stores/             # Pinia
├── router/
├── mock/               # Mock 数据与拦截
├── types/              # 全局 TS 类型
└── utils/
```

---

## 4. 组件库使用规范（Element Plus / Pro 范式）

Element Plus 本身是组件库，不直接提供 Pro 级业务组件。**因此在 `components/` 下二次封装一层"Pro 组件"**，让页面层只关心配置（schema/columns），不重复写样板代码。这一层是 Demo 一致性的关键。

### 4.1 必做的二次封装
- **`ProTable`**：接收 `columns` 配置 + `request`（mock）函数，内置筛选栏、分页、加载/空/错误态、批量操作插槽。工单列表、坐席排行等都复用它。
- **`ProForm`**：schema 驱动渲染 `el-form`，统一校验与布局，用于 SLA 配置、成员编辑。
- **`PageContainer`**：统一页面头部（标题 + 面包屑 + 右上操作按钮）+ 内容卡片留白。
- **`StatCard` / `StatusTag` / `ChartCard`**：见 PRD 指标卡、状态标签、图表卡。

### 4.2 使用约定
- 全局按需自动引入：用 `unplugin-vue-components` + `unplugin-auto-import` 配置 Element Plus 自动导入，**不要手动逐个 import**。
- 图标统一用 **Lucide**（`lucide-vue-next`），经 `components/base/DsIcon.vue` 封装，传 kebab 名称（如 `message-circle`）；描边风格、stroke-width 1.8。这是 design system 绑定的图标规范，与基准图一致。**不使用 `@element-plus/icons-vue`**，也不手写 SVG / 用 emoji 当功能图标。
- 表格优先用 `ProTable`，不要在页面里裸写 `el-table` 重复逻辑。
- 弹层：详情用 `el-drawer`（抽屉），表单用 `el-dialog`。
- 反馈：统一用 `ElMessage` / `ElNotification`，不要 alert。

---

## 5. Design System 与 Token 对接（核心）

这是「设计 → 前端」一致性的命脉。**所有视觉值必须来自 token，禁止在组件里写魔法数字/硬编码颜色。**

### 5.1 Token 来源
Claude Design 产出的设计稿会携带一套设计变量（颜色、字号、间距、圆角、阴影、栅格）。把它们落成 `src/assets/styles/tokens.scss`，例如：

```scss
:root {
  /* —— 颜色 —— */
  --color-primary: #2f6bff;          /* 来自 Design 主色 */
  --color-success: #18a058;
  --color-warning: #f0a020;
  --color-danger:  #d03050;
  --color-text-primary:   #1f2329;
  --color-text-secondary: #646a73;
  --color-border: #e5e6eb;
  --color-bg-page: #f5f6f7;
  --color-bg-card: #ffffff;

  /* —— 间距（8pt 栅格）—— */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-5: 24px; --space-6: 32px;

  /* —— 圆角 —— */
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 12px;

  /* —— 字号 —— */
  --font-size-sm: 12px; --font-size-base: 14px;
  --font-size-lg: 16px; --font-size-title: 20px;

  /* —— 阴影 —— */
  --shadow-card: 0 1px 4px rgba(0,0,0,.06);
}
```

### 5.2 用 Token 覆盖 Element Plus 主题
Element Plus 自身用 CSS 变量（`--el-color-primary` 等）。在 `element.scss` 里把 Element 变量**映射到我们的 token**，实现一处改、全局变：

```scss
:root {
  --el-color-primary: var(--color-primary);
  --el-border-radius-base: var(--radius-md);
  --el-text-color-primary: var(--color-text-primary);
  --el-bg-color: var(--color-bg-card);
  /* ……按需继续映射 */
}
```

这样设计稿调整主色，只需改 `tokens.scss` 一行，Element Plus 组件与自定义组件同步生效。

### 5.3 规则
- 组件样式只允许引用 `var(--...)`，不写死值。
- 间距一律走 8pt 栅格 token。
- 暗色主题（加分项）：再准备一套 `[data-theme="dark"]` 下的 token 覆盖即可，组件无需改动。

---

## 6. 对接 Claude Design 的工作流

> 目标：让 Claude Design 的产物能高保真、低损耗地转成代码。

1. **先要 Token，再写页面**：拿到 Claude Design 的设计稿后，**第一步是提取/确认设计变量**（色板、字阶、间距、圆角、阴影、栅格），落地到 `tokens.scss` 并完成第 5.2 节的 Element 映射。这是后续所有页面的基础。
2. **组件映射**：把设计稿中的视觉元素映射到「Element Plus 原生组件」或「`components/` 下的 Pro 封装」。能用现成组件就不要重造；样式差异通过 token + 局部 SCSS 微调解决。
3. **按页面交付**：以 PRD 的页面优先级（P0→P2）为序，一个页面一个 PR/提交。每页完成默认态、加载态、空态。
4. **逐页比对**：每完成一页，对照设计稿核对间距、字号、颜色、圆角是否与 token 一致；不一致时优先修 token，而非在页面里打补丁。
5. **截图回看**：用 Claude Design 的设计图作为视觉验收基准，确保还原度。

> 实操提示：在 Claude Code 里可以这样下指令——
> 「读 CLAUDE.md 和 PRD.md，先初始化 Vite+Vue3+TS 工程并接入 Element Plus 自动按需引入，建立 tokens.scss 与 Element 主题映射，然后实现 BasicLayout 和工作台页面（含 5 张指标卡 + 趋势图 + 我的待办），数据走 mock。」
> 之后逐页推进：工单列表 → 工单详情（含 AI 面板）→ 看板。

---

## 7. Mock 数据约定

- 所有 `api/` 函数返回 Promise，内部从 `mock/` 读数据并模拟 200~600ms 延迟，用于展示 loading 态。
- AI 辅助回复：mock 一组预置草稿，点击「生成」时先 loading、再逐条渲染（可做打字机/流式效果增强演示张力）。
- 列表数据量给足（如工单 50+ 条）以演示分页与筛选。

---

## 8. 代码质量要求

- 组件用 `<script setup lang="ts">`，props/emits 显式声明类型。
- 复用逻辑抽 composables（`use*`）。
- 命名：组件 PascalCase，文件与目录 kebab/Pascal 一致即可，保持统一。
- 提交前过 ESLint + Prettier，无 console、无 TS 报错。
- 不引入与本 Demo 无关的重型依赖。

---

## 9. 验收清单（Demo 可演示标准）

- [ ] 主题色等设计变量集中在 `tokens.scss`，改一处全局生效
- [ ] Element Plus 已映射到 token，视觉与设计稿一致
- [ ] P0 三个页面完整可走通演示动线（工作台→列表→详情→AI→状态流转→看板）
- [ ] 表格筛选/分页/批量操作正常，含空/加载态
- [ ] 工单详情 AI 面板有生成动效与一键填入
- [ ] 看板图表渲染正常、响应筛选
- [ ] 1440px 桌面端布局无错位
- [ ] 无 TS / Lint 报错
