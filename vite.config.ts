import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
// 构建时 base 指向 GitHub Pages 子路径 /DeskFlow/；开发时为根 /
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/DeskFlow/' : '/',
  plugins: [
    vue(),
    // 自动按需引入 Element Plus 组件与 API（不要手动逐个 import）
    AutoImport({
      imports: ['vue', 'vue-router', 'pinia', '@vueuse/core'],
      resolvers: [ElementPlusResolver()],
      dts: 'src/types/auto-imports.d.ts',
    }),
    // 仅自动注册本项目 src/components 下的组件；Element Plus 由 main.ts 全量 use
    Components({
      dts: 'src/types/components.d.ts',
      dirs: ['src/components'],
      deep: true,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
}))
