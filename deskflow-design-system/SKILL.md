---
name: deskflow-design
description: Use this skill to generate well-branded interfaces and assets for DeskFlow (智能客服工单中台 / intelligent customer-service ticketing middle-platform), either for production or throwaway prototypes/mocks. Contains essential design guidelines, color & type tokens (light + dark), fonts, chart palette, semantic conventions, and a full interactive console UI kit for prototyping.
user-invocable: true
---

# DeskFlow Design System — Skill

DeskFlow is a **light-first, clean, rounded, soft-shadow** design system for a B-end customer-service ticketing console used by support agents all day. Low visual noise, clear hierarchy, generous whitespace, large radii, friendly blue primary. Every color token ships a **dark-mode counterpart**.

## How to use
1. **Read `README.md` first** — it has the full context, content/tone rules, visual foundations, iconography, component spec, and the binding **semantic conventions** (priority/status/channel color maps, drawer-vs-dialog rules).
2. **Load the tokens:** link `colors_and_type.css` (color light+dark, type scale, spacing 8pt, radius, shadow, chart palette `chart-1…8` + sequential + channel + auxiliary) and `components.css` (buttons, inputs, select, table, card, tag, steps).
3. **Reuse the UI kit:** `ui_kits/console/` is a high-fidelity interactive recreation (Dashboard / Ticket List / Ticket Detail). Copy its JSX components (`Sidebar`, `Topbar`, `Select`, `Tag`, `Channel`, `LineChart`, `DonutChart`, `MetricCard`, `StatusSteps`, AI panel) as a starting point.
4. **Browse specimens:** `preview/` holds small token/component cards.

## Hard rules
- Use the tokens — never invent colors. Page bg `--bg-page`, cards white `--bg-card` with `--shadow-card`, 16px radius, no border.
- Fonts: **macOS system stack** — San Francisco (`-apple-system`, Latin/numbers) + **PingFang SC 苹方** (Chinese); no webfont loaded. Metrics use tabular figures (`.ds-metric`).
- Icons: **Lucide** (CDN), stroke-width 1.8, outline only. No hand-rolled SVG icons, no emoji as icons.
- Charts: lock channel colors (在线/邮件/电话), use `chart-1…8` for categorical, `chart-good/warn/bad` for semantic.
- Respect the priority/status color maps and drawer(详情)/dialog(表单) conventions.

## Output mode
- **Visual artifacts** (slides, mocks, throwaway prototypes): copy assets/tokens out and produce static/interactive HTML for the user to view.
- **Production code:** read the rules here and apply the tokens/components directly.

If invoked with no guidance, ask what the user wants to build, ask a few focused questions, then act as an expert DeskFlow designer producing HTML artifacts or production code as needed.
