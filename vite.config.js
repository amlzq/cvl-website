import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  // 自定义域名 cvl.zeaon.dev 绑定到 Pages 的根路径，因此不使用子路径 base
  base: '/',
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        docs: resolve(root, 'docs.html'),
        privacy: resolve(root, 'privacy.html'),
        terms: resolve(root, 'terms.html'),
        'browser-index': resolve(root, 'browser/index.html'),
        'browser-docs': resolve(root, 'browser/docs.html'),
        'browser-privacy': resolve(root, 'browser/privacy.html'),
        'browser-terms': resolve(root, 'browser/terms.html'),
        'desktop-index': resolve(root, 'desktop/index.html'),
        'desktop-docs': resolve(root, 'desktop/docs.html'),
        'desktop-privacy': resolve(root, 'desktop/privacy.html'),
        'desktop-terms': resolve(root, 'desktop/terms.html'),
        'office-index': resolve(root, 'office/index.html'),
        'office-docs': resolve(root, 'office/docs.html'),
        'office-privacy': resolve(root, 'office/privacy.html'),
        'office-terms': resolve(root, 'office/terms.html'),
      },
    },
  },
})
