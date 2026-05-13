// vite.config.js
import { defineConfig } from 'vite'

export default defineConfig({
  // 强制 Vite 以项目根目录为基准，识别 index.html
  root: './',
  server: {
    open: true // 自动打开浏览器
  }
})