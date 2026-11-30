import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import siteZhCN from '../src/js/locales/zh-cn.js'
import productZhCN from '../src/js/locales/product-zh-cn.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const products = ['browser', 'desktop', 'office']
const pages = ['index', 'docs', 'privacy', 'terms']

const entities = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => entities[char])
}

for (const product of products) {
  for (const page of pages) {
    const isIndex = page === 'index'
    const h1Key = isIndex ? `index.${product}.title1` : `page.${page}.${product}`
    const values = {
      PRODUCT: product,
      PAGE: page,
      TITLE: productZhCN[`meta.${page}.${product}.title`],
      DESCRIPTION: productZhCN[`meta.${page}.${product}.desc`],
      H1_KEY: h1Key,
      H1_TEXT: productZhCN[h1Key],
      HERO_DESC: isIndex ? siteZhCN[`products.${product}.desc`] : '',
      F1_TEXT: isIndex ? siteZhCN[`products.${product}.f1`] : '',
      F1D_TEXT: isIndex ? productZhCN[`index.${product}.f1d`] : '',
    }

    for (const [key, value] of Object.entries(values)) {
      if (value === undefined) throw new Error(`Missing locale value for ${product}/${page}: ${key}`)
    }

    const templatePath = path.join(root, 'src', 'templates', `product-${page}.html`)
    let html = fs.readFileSync(templatePath, 'utf8')

    for (const [key, value] of Object.entries(values)) {
      html = html.replaceAll(`{{${key}}}`, escapeHtml(value))
    }

    if (html.includes('{{')) {
      throw new Error(`Unresolved placeholder in ${product}/${page}.html`)
    }

    const outputDir = path.join(root, product)
    fs.mkdirSync(outputDir, { recursive: true })
    fs.writeFileSync(path.join(outputDir, `${page}.html`), html)
  }
}

console.log(`Generated ${products.length * pages.length} product pages`)
