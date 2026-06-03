# DeskFlow · 智能客服工单中台（Demo）

B 端中后台演示前端，配合 `deskflow-design-system` 落地「设计 → 前端」一体化。技术栈见 [CLAUDE.md](CLAUDE.md)，需求见 [docs/PRD.md](docs/PRD.md)。

## 快速开始

```bash
pnpm install
pnpm dev        # 启动开发服务器 http://localhost:5173
pnpm build      # 类型检查 (vue-tsc) + 生产构建
pnpm preview    # 预览构建产物
```

## 技术栈

Vue 3 `<script setup>` + TypeScript(strict) + Vite · Element Plus（Pro 范式二次封装）· Vue Router 4 · Pinia · ECharts(vue-echarts) · Lucide 图标 · SCSS + CSS 变量对接 design token。

## 目录

```
src/
├── assets/styles/   tokens / element 映射 / base / mixins / global
├── components/
│   ├── base/        DsIcon DsAvatar DsTag DsChannel DsSelect DsCheckbox
│   ├── charts/      LineChart DonutChart Sparkline (ECharts)
│   └── pro/         PageContainer ProTable ProForm StatCard ChartCard
│                    StatusSteps EmptyState ErrorState
├── constants/       semantic.ts —— 状态/优先级/渠道/SLA 颜色映射（唯一来源）
├── layouts/         BasicLayout（侧栏 + 顶栏）
├── views/           dashboard / tickets / analytics / knowledge / settings
├── api/  mock/  stores/  router/  types/  utils/
```

## 设计系统对接（一致性命脉）

- **所有视觉值来自 token**：`src/assets/styles/tokens.scss` 直接对接 `deskflow-design-system/colors_and_type.css`。改主色只改一处，Element Plus 与自定义组件同步生效（映射见 `element.scss`）。
- **暗色主题**：仅切 `[data-theme="dark"]` token，组件零改动。顶栏月亮/太阳按钮切换。
- **语义绑定**：优先级/状态/渠道/SLA 的颜色与文案统一走 `constants/semantic.ts`，禁止各页临时改色。
- **规范文档**：[docs/design-guidelines.md](docs/design-guidelines.md)（设计原则）、[docs/component-inventory.md](docs/component-inventory.md)（组件用法）。
- **视觉基准**：`docs/design-refs/` 浅色/暗色 × 工作台/列表/详情。

## 页面（PRD 优先级）

| | 页面 | 说明 |
|---|---|---|
| P0 | 工作台 | 5 指标卡 + 趋势折线 + 渠道环形 + 我的待办 |
| P0 | 工单列表 | ProTable：筛选 / 分页 / 批量 / 三态；行点击抽屉详情 |
| P0 | 工单详情 | 对话流 + 客户信息 + AI 辅助（生成/总结/推荐，含四态）+ 状态步骤条 |
| P1 | 数据看板 | SLA 仪表 / 趋势柱 / 漏斗 / 渠道饼 / 坐席排行 |
| P2 | 知识库 / 系统设置 | 列表搜索 / 成员(对话框编辑) + SLA 表单 + 标签 |

> 数据全 Mock（`src/mock/`），API 模拟 200–600ms 延迟以展示 loading 态。

## 说明

- 图标采用 **Lucide**（`lucide-vue-next`，经 `components/base/DsIcon.vue` 封装），匹配 design system 绑定的描边图标规范与基准图。详见 [CLAUDE.md §4.2](CLAUDE.md)。
