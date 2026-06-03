# DeskFlow Design System
### 智能客服工单中台 (Intelligent Customer-Service Ticketing Platform)

DeskFlow is the in-house design system for a **B-end (enterprise) intelligent customer-service ticketing middle-platform** — the console that support agents live in all day to triage, work, and resolve customer tickets across channels (在线 / 邮件 / 电话). It also powers an **AI assist layer** that drafts replies, summarizes conversations, and recommends knowledge-base articles.

The system is **light-first, clean, soft, and rounded**. It is tuned for *long-session, low-fatigue* use by support teams: low visual noise, clear information hierarchy, generous whitespace, large corner radii, and soft shadows for elevation instead of heavy borders. Every color token ships with a **dark-mode counterpart** so the whole product can flip themes.

> This is not heavy "enterprise blue-and-white", and not aggressively flat. It is bright, friendly, and tactile.

---

## Sources & inputs

- **Reference image:** `uploads/03-preview_1592812846932.jpg` — a light, rounded SaaS admin kit ("BoltKit" style) used only for *tone* extraction (soft shadows, large radii, blue primary, pill status tags, airy tables). All concrete tokens below override the reference and follow the project brief.
- No codebase or Figma file was provided — the token set, components, and pages were authored from the written brief plus the reference tone.

---

## CONTENT FUNDAMENTALS — how copy is written

DeskFlow is a **Chinese-language B-end tool**. Copy is written for professional support agents who need to scan and act fast.

- **Language:** Simplified Chinese for all UI; Latin/numerals appear in IDs, metrics, timestamps, and the brand name.
- **Tone:** Calm, efficient, professional-friendly. Helpful but never chatty. The product is a *workbench*, not a marketing site.
- **Voice / person:** Addresses the agent's own context with possessives — 「我的待办」「我负责的工单」. System actions are stated plainly as verbs: 「生成回复建议」「总结对话」「分配给我」.
- **Casing:** Chinese has no case; Latin labels use Title Case for brand/nav (DeskFlow, SLA) and UPPERCASE only for short acronyms (SLA, AI, ID).
- **Buttons:** Verb-first, 2–4 characters where possible — 保存 / 取消 / 新建工单 / 转交 / 关闭工单 / 发送. Primary action is the most affirmative verb.
- **Numbers & metrics:** Always use tabular figures; pair a value with a unit and a period-over-period delta (环比 ↑/↓). E.g. 「待处理 128 · 较昨日 ↑12%」.
- **Empty / placeholder:** Short and instructive — 「搜索工单号、标题或客户」「暂无待办，喝杯咖啡 ☕」(emoji used *sparingly*, only in friendly empty-states).
- **Status & priority** are expressed as colored pill tags with a leading dot, never as raw text, so they read at a glance.
- **Emoji:** Rare. Allowed only in light empty-states/onboarding. Never in tables, metrics, or error messages.
- **Examples of microcopy:**
  - Metric card label: 「今日新增工单」 value 「86」 delta 「↑ 12% 环比昨日」
  - SLA countdown: 「剩余 02:14:30」 (warning) / 「已超时 00:42」 (danger)
  - AI panel CTA: 「生成回复建议」 sub: 「基于对话上下文生成 3 条草稿」

---

## VISUAL FOUNDATIONS

**Overall vibe.** Bright, airy, rounded, low-noise. Surfaces float on a soft gray page via shadow, not stroke. The mood is *trustworthy and calm* — a clean workspace you can stare at for eight hours.

- **Color.** A single confident blue primary (`#3B6CF6`) carries actions and active states. Four functional colors (success green, warning amber, danger red, info cyan-blue) each have a solid + light-background pair. Neutrals are a slightly cool gray ramp (9 steps) so whites read crisp. Backgrounds: page `#F5F6FA`, cards pure white. Dark mode swaps to a deep navy-charcoal page (`#0F1420`) with raised `#181E2C` cards.
- **Type.** **macOS system-native stack** — **San Francisco** (`-apple-system` / Latin & numbers) paired with **PingFang SC 苹方** (Chinese). No webfont is loaded; off-Mac it falls back to Helvetica Neue / Microsoft YaHei / Segoe UI. Body is 14px (B-end default), metrics 32–40px extrabold with tabular figures and negative tracking. Headings are bold with tight line-height; body uses 1.6 line-height for comfortable reading.
- **Spacing.** Strict **8pt grid** (4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64). Card padding is 24px; control gaps 8–12px; section gaps 24px.
- **Backgrounds.** Flat tinted fills only — **no photographic imagery, no full-bleed hero images, no hand-drawn illustration, no repeating texture, no gradients** in chrome. The one place gradient appears is data viz (sequential heat scales) and subtle metric-card sparkline fills. Surfaces are solid; depth is shadow.
- **Animation.** Quick and unobtrusive. Transitions 120–180ms, `ease`/`ease-out`. Hover = background/shadow shift; no bounce, no parallax, no infinite loops. Drawers/dialogs fade + slide ~200ms. Respects `prefers-reduced-motion`.
- **Hover states.** Buttons darken (primary → `-hover`); secondary/ghost gain a subtle gray fill; cards lift with a stronger shadow + 2px rise; table rows get a `--bg-subtle` wash; nav items get a light fill.
- **Press states.** Buttons nudge down 0.5px and scale to .99 — a small tactile "give". No color flash beyond the `-active` token.
- **Borders.** Used sparingly and thin (1px). Inputs/selects get a `--border-strong` resting stroke that turns primary + focus-ring on focus. Cards prefer shadow over border. Dividers are 1px `--divider`, lighter than borders.
- **Shadows / elevation.** Three tiers: `--shadow-card` (resting cards), `--shadow-hover` (lifted/interactive), `--shadow-popover` (menus, drawers, dialogs). Soft, multi-layer, low-opacity, cool-tinted. Focus uses a 3px primary-alpha ring.
- **Focus ring.** `--shadow-focus` — 3px primary at ~18% alpha. Always visible on keyboard focus.
- **Transparency & blur.** Modal/drawer scrim is `--bg-overlay` (~45% ink). Optional backdrop-blur on sticky toolbars. Otherwise surfaces are opaque.
- **Corner radii.** Generously round: inputs/buttons/selects 12px, cards 16px, dialogs/drawers 20px, tags/avatars full pill. Small inner chips 8px.
- **Cards.** White (or `#181E2C` dark), **16px radius**, `--shadow-card`, **no border** by default, 24px padding. Interactive cards add `.card-hover`. This is the single most repeated surface in the product.
- **Imagery color vibe.** N/A for chrome (no imagery). Avatars are flat colored initials. Data viz uses a curated bright-but-not-harsh palette balanced for white backgrounds.

---

## ICONOGRAPHY

- **Icon set:** [**Lucide**](https://lucide.dev) (CDN). Chosen for its **rounded line style and consistent ~1.8px stroke**, which matches the friendly-rounded brand. Loaded via `<script src="https://unpkg.com/lucide@latest"></script>` then `lucide.createIcons()`.
- **Style rules:** Stroke (outline) icons only, never filled/duotone, 18–20px in UI, 16px inside buttons, `stroke-width: 1.8`. Icon color inherits `currentColor` — secondary text gray by default, primary blue when active.
- **Usage:** Nav items, button affixes (leading), table action triggers, metric-card glyphs, channel indicators, AI-panel actions. Channel icons: `message-circle` (在线), `mail` (邮件), `phone` (电话).
- **Emoji:** Not used as iconography. A single emoji may appear in a friendly empty-state only. Never as a functional icon.
- **Unicode:** Arrows `↑ ↓` are used for environment-light delta indicators next to metrics (with semantic color), and `›` style chevrons come from Lucide, not unicode.
- **No hand-rolled SVG icons** — always pull from Lucide so stroke weight and corner radius stay consistent.

---

## COMPONENT SPEC (summary — see `components.css` for the source)

| Component | Spec |
|---|---|
| **Button / Primary** | 36px tall, radius-md (12px), blue fill, white text; hover→`-hover`, active→`-active` + 0.5px press |
| **Button / Secondary** | white fill, `--border-strong` stroke, gray hover fill |
| **Button / Text** | transparent, primary text, primary-bg hover |
| **Button / Danger** | danger fill, brightness-down hover |
| **Input** | 38px, radius-md, `--border-strong` stroke → primary + focus ring on focus |
| **Select / Dropdown** | input-styled trigger + popover menu (`--shadow-popover`), selected option in primary-bg |
| **Table** | header `--gray-50` bg, 44px header row, 56px body rows, 1px `--divider` row lines, optional zebra (`.is-striped`), row hover wash |
| **Card** | white, radius-lg (16px), `--shadow-card`, 24px padding, no border |
| **Tag** | pill, 24px, semantic color on light-bg pair, leading dot |
| **Steps (状态步骤条)** | done = success node, active = primary node + ring, upcoming = gray |

### SEMANTIC CONVENTIONS (binding)

**工单优先级 → 颜色**
| 优先级 | Token | Tag |
|---|---|---|
| 紧急 | `danger` | `tag-danger` 红 |
| 高 | `warning` | `tag-warning` 橙 |
| 中 | `info` / `primary` | `tag-info` |
| 低 | 中性 | `tag-neutral` 灰 |

**工单状态 → 颜色**
| 状态 | Tag |
|---|---|
| 待处理 | `tag-warning` (橙，待人接手) |
| 处理中 | `tag-primary` (蓝，进行中) |
| 待回复 | `tag-info` (青蓝，等待客户) |
| 已解决 | `tag-success` (绿) |
| 已关闭 | `tag-neutral` (灰) |

**弹层规则**
- **详情 → 抽屉 (drawer)**，从右侧滑入，radius-xl 左侧圆角。
- **表单 → 对话框 (dialog)**，居中，radius-xl，scrim 遮罩。

---

## INDEX — what's in this folder

| Path | What |
|---|---|
| `colors_and_type.css` | All foundation tokens: color (light+dark), type scale, spacing, radius, shadow, **chart palette** |
| `components.css` | Component styles built on the tokens (buttons, inputs, select, table, card, tag, steps) |
| `README.md` | This file — context, content fundamentals, visual foundations, iconography, conventions |
| `SKILL.md` | Agent-Skill manifest for reuse in Claude Code |
| `preview/` | Small HTML specimen cards that populate the Design System tab |
| `ui_kits/console/` | The product UI kit — Dashboard, Ticket List, Ticket Detail (high-fidelity, interactive) |
| `assets/` | Logo + any copied visual assets |

### Chart color groups (for ECharts) — quick reference
- **Categorical:** `--chart-1` … `--chart-8` (cycle for pie/donut/multi-line/multi-bar)
- **Sequential:** `--chart-seq-1` … `--chart-seq-6` (single-hue light→dark, heat/单指标)
- **Semantic:** `--chart-good` / `--chart-warn` / `--chart-bad` (= success/warning/danger)
- **Channel (locked):** `--chart-channel-online` 在线 / `--chart-channel-email` 邮件 / `--chart-channel-phone` 电话
- **Auxiliary:** `--chart-axis` / `--chart-grid` / `--chart-tick` / `--chart-legend` / `--chart-tooltip-bg`
