import { applyTranslations, buildLanguageMenu } from './i18n.js'

const product = document.body.dataset.product || 'browser'
const base = `/${product}`

const productNav = [
  { key: 'browser', label: 'Browser 扩展' },
  { key: 'office', label: 'Office 加载项', disabled: true },
  { key: 'desktop', label: 'Desktop 应用', disabled: true },
]

const navLinks = productNav
  .map(({ key, label, disabled }) => {
    const className = `nav-link${key === product ? ' is-active' : ''}${disabled ? ' is-disabled' : ''}`
    const attrs = disabled
      ? ' aria-disabled="true" data-tip="马上到来" data-i18n-tip="common.comingSoon"'
      : ` href="/${key}/index.html"`
    const tag = disabled ? 'span' : 'a'
    return `          <${tag} class="${className}"${attrs} data-i18n="product.${key}">${label}</${tag}>`
  })
  .join('\n')

const header = `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="/" aria-label="CVL 中文变体检查器首页">
          <img class="brand-mark" src="/icon/96.png" alt="" aria-hidden="true" width="36" height="36" />
          <span class="brand-text" data-i18n="brand.name">中文变体检查器</span>
        </a>
        <nav class="site-nav" id="site-nav" aria-label="主导航">
${navLinks}
        </nav>
        <div class="header-controls">
          <button class="icon-btn nav-toggle" type="button" data-i18n-aria-label="a11y.menu" aria-label="打开菜单" aria-expanded="false" aria-controls="site-nav">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>`

const footer = `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-intro">
          <a class="brand" href="/" aria-label="CVL 中文变体检查器首页">
            <img class="brand-mark" src="/icon/96.png" alt="" aria-hidden="true" width="36" height="36" />
            <span class="brand-text" data-i18n="brand.name">中文变体检查器</span>
          </a>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4 data-i18n="footer.products">产品</h4>
            <ul>
              <li><a href="https://chromewebstore.google.com/detail/chinese-variants-linter/phnegnjebgcgjhdjedbpnejfplbfflbb" target="_blank" rel="noopener noreferrer">CVL for Chrome</a></li>
              <li><a href="https://addons.mozilla.org/en-US/firefox/addon/chinese-variants-linter/" target="_blank" rel="noopener noreferrer">CVL for Firefox</a></li>
              <li><a href="https://microsoftedge.microsoft.com/addons/detail/chinese-variants-linter/nbdholbmndoilmlepmgmfnnmoimcfibg" target="_blank" rel="noopener noreferrer">CVL for Edge</a></li>
              <li><span class="is-disabled" aria-disabled="true" data-tip="马上到来" data-i18n-tip="common.comingSoon" data-i18n="product.office">Office 加载项</span></li>
              <li><span class="is-disabled" aria-disabled="true" data-tip="马上到来" data-i18n-tip="common.comingSoon" data-i18n="product.desktop">Desktop 应用</span></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 data-i18n="footer.docs">文档</h4>
            <ul>
              <li><a href="/browser/docs.html" data-i18n="product.browser">Browser 扩展</a></li>
              <li><span class="is-disabled" aria-disabled="true" data-tip="马上到来" data-i18n-tip="common.comingSoon" data-i18n="product.office">Office 加载项</span></li>
              <li><span class="is-disabled" aria-disabled="true" data-tip="马上到来" data-i18n-tip="common.comingSoon" data-i18n="product.desktop">Desktop 应用</span></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 data-i18n="footer.resources">资源</h4>
            <ul>
              <li><a href="https://github.com/amlzq" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="${base}/privacy.html" data-i18n="footer.privacyPolicy">隐私权政策</a></li>
              <li><a href="${base}/terms.html" data-i18n="footer.terms">服务条款</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© <span data-year>2026</span> Zeaon <span data-i18n="footer.license">MIT 许可</span></span>
        <div class="footer-controls">
          <div class="locale-menu" id="locale-menu">
            <button class="icon-btn locale-toggle" id="locale-toggle" type="button" aria-haspopup="true" aria-expanded="false" data-i18n-aria-label="lang.label" data-i18n-title="lang.label" aria-label="选择语言" title="选择语言">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z" />
              </svg>
              <span class="locale-current" data-locale-current>简体中文</span>
            </button>
            <div class="locale-list" id="locale-list" role="menu"></div>
          </div>
          <button class="icon-btn theme-toggle" type="button" data-i18n-aria-label="a11y.theme" data-i18n-title="a11y.theme" aria-label="切换深浅色主题" title="切换深浅色主题">
            <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
            </svg>
          </button>
        </div>
      </div>
    </footer>`

document.body.insertAdjacentHTML('afterbegin', header)
document.body.insertAdjacentHTML('beforeend', footer)
buildLanguageMenu()
applyTranslations()
