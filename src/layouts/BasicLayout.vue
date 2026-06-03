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

      <div class="sidebar-spacer" />
      <div class="sidebar-foot">
        <DsAvatar :name="app.user.name" :color="app.user.color" :size="34" />
        <div style="min-width: 0">
          <div class="user-name" style="font-size: 13px">{{ app.user.name }}</div>
          <div class="user-role">{{ app.user.role }}</div>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <div class="main">
      <header class="topbar">
        <div class="topsearch">
          <label class="input input-search" style="position: relative">
            <span class="input-affix" style="position: absolute; left: 12px"><DsIcon name="search" :size="18" /></span>
            <input style="padding-left: 24px" placeholder="搜索工单号、客户或关键词" />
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
  padding: 18px 14px;
  gap: 4px;
  overflow-y: auto;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px 18px;
}
.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  flex-shrink: 0;
  background: linear-gradient(135deg, var(--color-primary), #6e93f8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 4px 10px rgba(59, 108, 246, 0.3);
}
.brand-name {
  font: var(--fw-extrabold) 18px / 1 var(--font-sans);
  color: var(--text-primary);
  letter-spacing: -0.01em;
}
.brand-sub {
  font: var(--fw-medium) 11px / 1 var(--font-sans);
  color: var(--text-placeholder);
  margin-top: 3px;
}
.nav-group-label {
  font: var(--fw-semibold) 11px / 1 var(--font-sans);
  color: var(--text-placeholder);
  padding: 14px 10px 8px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 11px;
  height: 40px;
  padding: 0 11px;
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
.nav-item.is-active::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 9px;
  bottom: 9px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--color-primary);
}
.nav-badge {
  margin-left: auto;
  height: 19px;
  min-width: 19px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--color-danger);
  color: #fff;
  font: var(--fw-bold) 11px / 19px var(--font-num);
  text-align: center;
}
.nav-item.is-active .nav-badge {
  background: var(--color-primary);
}
.sidebar-spacer {
  flex: 1;
}
.sidebar-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: var(--radius-md);
  background: var(--bg-subtle);
}
.user-name {
  font: var(--fw-semibold) var(--fs-body) / 1 var(--font-sans);
  color: var(--text-primary);
}
.user-role {
  font: 11px / 1 var(--font-sans);
  color: var(--text-placeholder);
  margin-top: 3px;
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
  gap: 14px;
  padding: 0 24px;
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
  font-size: 11px;
  color: var(--text-placeholder);
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 2px 6px;
  font-family: var(--font-num);
}
.top-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
}
.top-sep {
  width: 1px;
  height: 24px;
  background: var(--divider);
  margin: 0 6px;
}
.user-chip {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 4px 8px 4px 4px;
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: background 0.14s ease;
}
.user-chip:hover {
  background: var(--bg-subtle);
}
</style>
