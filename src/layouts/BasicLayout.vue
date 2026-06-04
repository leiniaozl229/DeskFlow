<script setup lang="ts">
/** 基础布局：侧边导航 + 顶栏 + 内容区。移植自 Chrome.jsx。 */
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import DsIcon from '@/components/base/DsIcon.vue'
import DsAvatar from '@/components/base/DsAvatar.vue'

const route = useRoute()
const router = useRouter()
const app = useAppStore()

const mainNav = [
  { name: 'dashboard', label: '工作台', icon: 'layout-dashboard' },
  { name: 'tickets', label: '工单', icon: 'ticket', badge: app.ticketBadge },
  { name: 'knowledge', label: '知识库', icon: 'book-open' },
  { name: 'analytics', label: '报表', icon: 'bar-chart-3' },
]
const sysNav = [
  { name: 'settings', label: '设置', icon: 'settings' },
  { name: 'design-system', label: '设计系统', icon: 'palette' },
]

const activeName = computed(() => {
  // 工单详情高亮「工单」
  if (route.name === 'ticket-detail') return 'tickets'
  return route.name as string
})

function go(name: string) {
  router.push({ name })
}
</script>

<template>
  <div class="app">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark"><DsIcon name="headphones" :size="20" /></div>
        <div>
          <div class="brand-name">DeskFlow</div>
          <div class="brand-sub">智能客服工单中台</div>
        </div>
      </div>

      <div
        v-for="it in mainNav"
        :key="it.name"
        class="nav-item"
        :class="{ 'is-active': activeName === it.name }"
        @click="go(it.name)"
      >
        <DsIcon :name="it.icon" :size="19" />
        <span>{{ it.label }}</span>
        <span v-if="it.badge" class="nav-badge">{{ it.badge }}</span>
      </div>

      <div class="nav-group-label">系统</div>
      <div
        v-for="it in sysNav"
        :key="it.name"
        class="nav-item"
        :class="{ 'is-active': activeName === it.name }"
        @click="go(it.name)"
      >
        <DsIcon :name="it.icon" :size="19" />
        <span>{{ it.label }}</span>
      </div>

    </aside>

    <!-- Main -->
    <div class="main">
      <header class="topbar">
        <div class="topsearch">
          <label class="input input-search" style="position: relative">
            <span class="input-affix" style="position: absolute; left: 12px"><DsIcon name="search" :size="18" /></span>
            <input style="padding-left: var(--space-6)" placeholder="搜索工单号、客户或关键词" />
            <kbd class="kbd">⌘K</kbd>
          </label>
        </div>
        <div class="top-actions">
          <button class="icon-btn" title="切换主题" @click="app.toggleTheme()">
            <DsIcon :name="app.theme === 'dark' ? 'sun' : 'moon'" :size="18" />
          </button>
          <button class="icon-btn" title="帮助"><DsIcon name="help-circle" :size="18" /></button>
          <button class="icon-btn" title="通知"><DsIcon name="bell" :size="18" /><span class="dot-badge" /></button>
          <div class="top-sep" />
          <div class="user-chip">
            <DsAvatar :name="app.user.name" :color="app.user.color" :size="34" />
            <div>
              <div class="user-name">{{ app.user.name }}</div>
              <div class="user-role">{{ app.user.status }}</div>
            </div>
            <DsIcon name="chevron-down" class="muted" :size="18" />
          </div>
        </div>
      </header>

      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </div>
</template>

<style scoped>
.app {
  display: grid;
  grid-template-columns: 236px 1fr;
  height: 100vh;
  background: var(--bg-page);
}
.sidebar {
  background: var(--bg-card);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: var(--space-5) var(--space-4);
  gap: var(--space-1);
  overflow-y: auto;
}
.brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-2) var(--space-5);
}
.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-md);
  flex-shrink: 0;
  background: var(--gradient-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-inverse);
  box-shadow: var(--brand-glow);
}
.brand-name {
  font: var(--fw-extrabold) var(--fs-h4) / 1 var(--font-sans);
  color: var(--text-primary);
  letter-spacing: -0.01em;
}
.brand-sub {
  font: var(--fw-medium) var(--fs-caption) / 1 var(--font-sans);
  color: var(--text-placeholder);
  margin-top: var(--space-1);
}
.nav-group-label {
  font: var(--fw-semibold) var(--fs-caption) / 1 var(--font-sans);
  color: var(--text-placeholder);
  padding: var(--space-4) var(--space-3) var(--space-2);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: 40px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  cursor: pointer;
  font: var(--fw-medium) var(--fs-body) / 1 var(--font-sans);
  transition: background 0.14s ease, color 0.14s ease;
  position: relative;
}
.nav-item:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}
.nav-item.is-active {
  background: var(--color-primary-bg);
  color: var(--color-primary);
  font-weight: var(--fw-semibold);
}
.nav-badge {
  margin-left: auto;
  height: 19px;
  min-width: 19px;
  padding: 0 var(--space-2);
  border-radius: 999px;
  background: var(--color-danger);
  color: var(--text-inverse);
  font: var(--fw-bold) var(--fs-caption) / 19px var(--font-num);
  text-align: center;
}
.nav-item.is-active .nav-badge {
  background: var(--color-primary);
}
.user-name {
  font: var(--fw-semibold) var(--fs-body) / 1 var(--font-sans);
  color: var(--text-primary);
}
.user-role {
  font: var(--fs-caption)/ 1 var(--font-sans);
  color: var(--text-placeholder);
  margin-top: var(--space-1);
}

.main {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100vh;
}
.topbar {
  height: 60px;
  flex-shrink: 0;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: 0 var(--space-6);
}
.topsearch {
  width: 320px;
  max-width: 38vw;
}
.topsearch .input {
  height: 38px;
  background: var(--bg-subtle);
  border-color: transparent;
}
.topsearch .input:focus-within {
  background: var(--bg-card);
}
.kbd {
  margin-left: auto;
  font-size: var(--fs-caption);
  color: var(--text-placeholder);
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  padding: var(--space-1) var(--space-2);
  font-family: var(--font-num);
}
.top-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.top-sep {
  width: 1px;
  height: 24px;
  background: var(--divider);
  margin: 0 var(--space-2);
}
.user-chip {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-2) var(--space-1) var(--space-1);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: background 0.14s ease;
}
.user-chip:hover {
  background: var(--bg-subtle);
}
</style>
