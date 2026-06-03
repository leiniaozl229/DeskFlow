import { defineStore } from 'pinia'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'deskflow-theme'

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

export const useAppStore = defineStore('app', {
  state: () => ({
    theme: (localStorage.getItem(STORAGE_KEY) as Theme) || 'light',
    user: {
      name: '周磊',
      role: '高级客服坐席',
      status: '在线 · 接待中',
      color: 'var(--chart-4)',
    },
    todoCount: 12,
    ticketBadge: 128,
  }),
  actions: {
    initTheme() {
      applyTheme(this.theme)
    },
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark'
      localStorage.setItem(STORAGE_KEY, this.theme)
      applyTheme(this.theme)
    },
  },
})
