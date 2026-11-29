import { t, onLocaleChange } from './i18n.js'

const product = document.body.dataset.product || 'browser'
const page = document.body.dataset.page
const content = document.querySelector('.docs-content')
const legacyProduct = ['browser', 'desktop', 'office'].includes(product) ? product : 'browser'

const REPOS = {
  desktop: 'https://github.com/amlzq/cvl-for-mac',
  office: 'https://github.com/amlzq/cvl-for-office',
}

const STORES = [
  {
    href: 'https://chromewebstore.google.com/detail/chinese-variants-linter/phnegnjebgcgjhdjedbpnejfplbfflbb',
    icon: 'https://www.google.com/chrome/static/images/chrome-logo-m100.svg',
    label: 'Chrome',
    title: 'docs.browser.store1',
  },
  {
    href: 'https://microsoftedge.microsoft.com/addons/detail/chinese-variants-linter/nbdholbmndoilmlepmgmfnnmoimcfibg',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Microsoft_Edge_logo_%282019%29.svg',
    label: 'Edge',
    title: 'docs.browser.store2',
  },
  {
    href: 'https://addons.mozilla.org/en-US/firefox/addon/chinese-variants-linter/',
    icon: 'https://www.mozilla.org/media/protocol/img/logos/firefox/browser/logo.svg',
    label: 'Firefox',
    title: 'docs.browser.store3',
  },
]

function heading(level, key, id) {
  return `<h${level} id="${id}">${t(key)}</h${level}>`
}

function faqItem(questionKey, answerKey) {
  return `<details class="faq-item"><summary>${t(questionKey)}</summary><div><p>${t(answerKey)}</p></div></details>`
}

function storeGrid() {
  const items = STORES.map(
    (store) => `
      <a class="platform-item" href="${store.href}" target="_blank" rel="noopener noreferrer">
        <span class="platform-icon"><img src="${store.icon}" alt="${store.label}" width="26" height="26" loading="lazy" /></span>
        <span class="platform-text"><strong>${t(store.title)}</strong><span>${t('docs.browser.storeSub')}</span></span>
      </a>`,
  ).join('')
  return `<div class="platform-grid">${items}</div>
    <div class="callout"><p>${t('docs.browser.perm')}</p></div>`
}

function repoGrid() {
  const isDesktop = product === 'desktop'
  const titleKey = isDesktop ? 'docs.install.desktop' : 'docs.install.office'
  const buttonKey = isDesktop ? 'docs.desktop.btn' : 'docs.office.btn'
  const noteKey = isDesktop ? 'docs.desktop.install.note' : 'docs.office.install.note'
  const icon = isDesktop
    ? 'https://www.google.com/s2/favicons?domain=apple.com&sz=128'
    : 'https://www.google.com/s2/favicons?domain=office.com&sz=128'
  const label = isDesktop ? 'Apple' : 'Office'

  return `
    <div class="platform-grid">
      <a class="platform-item" href="${REPOS[product]}" target="_blank" rel="noopener noreferrer">
        <span class="platform-icon"><img src="${icon}" alt="${label}" width="26" height="26" loading="lazy" /></span>
        <span class="platform-text"><strong>${t(titleKey)}</strong><span>${t(buttonKey)}</span></span>
      </a>
    </div>
    <div class="callout callout-note"><p>${t(noteKey)}</p></div>`
}

function installSection() {
  return `${heading(2, 'docs.nav.install', 'install')}
    ${product === 'browser' ? storeGrid() : repoGrid()}`
}

function quickstartSection() {
  const parts = [
    heading(2, 'docs.nav.quickstart', 'quickstart'),
    heading(3, 'docs.quick.s2'),
    `<p>${t('docs.product.quick.s2p')}</p>`,
  ]

  if (product === 'browser') {
    parts.push(`<div class="callout callout-note"><p>${t('docs.quick.siteDefault')}</p></div>`)
  }

  const s3Key =
    product === 'browser' ? 'docs.quick.s3p' : `docs.${product}.quick.s3p`
  parts.push(heading(3, 'docs.quick.s3'), `<p>${t(s3Key)}</p>`)

  if (product === 'browser') {
    parts.push(
      `<p>${t('docs.browser.tips')}</p>`,
      heading(4, 'docs.browser.shortcut'),
      `<p>${t('docs.browser.shortcutP')}</p>`,
    )
  } else if (product === 'desktop') {
    parts.push(
      heading(4, 'docs.desktop.use'),
      '<ul>' +
        ['docs.desktop.li1', 'docs.desktop.li2', 'docs.desktop.li3', 'docs.desktop.li4']
          .map((key) => `<li>${t(key)}</li>`)
          .join('') +
        '</ul>',
      `<div class="callout"><p>${t('docs.desktop.local')}</p></div>`,
    )
  } else {
    parts.push(
      heading(4, 'docs.office.use'),
      '<ul>' +
        ['docs.office.li1', 'docs.office.li2', 'docs.office.li3']
          .map((key) => `<li>${t(key)}</li>`)
          .join('') +
        '</ul>',
      `<div class="callout callout-note"><p>${t('docs.office.note')}</p></div>`,
    )
  }

  return parts.join('\n    ')
}

function dictionarySection() {
  const items = ['docs.dict.li1', 'docs.dict.li2']
  if (product === 'browser') items.push('docs.dict.li3')

  return `${heading(2, 'docs.nav.dictionary', 'dictionary')}
    <p>${t(`docs.${product}.dict.intro`)}</p>
    ${heading(3, 'docs.dict.title1')}
    <ul>${items.map((key) => `<li>${t(key)}</li>`).join('')}</ul>
    ${heading(3, 'docs.dict.csvTitle')}
    <div class="code-block"><pre><code>软件,軟體
云端,雲端
里面,裡面</code></pre></div>
    ${heading(3, 'docs.dict.openccTitle')}
    <div class="code-block"><pre><code>软件 軟體
云端 雲端
里面 裡面</code></pre></div>
    <div class="callout callout-note"><p>${t('docs.dict.note')}</p></div>`
}

function faqSection() {
  const items = [faqItem('docs.faq.q1', 'docs.faq.a1')]

  if (product === 'browser') {
    items.push(faqItem('docs.faq.q2', 'docs.faq.a2'))
  } else if (product === 'desktop') {
    items.push(faqItem('docs.desktop.faq.q2', 'docs.desktop.faq.a2'))
  } else {
    items.push(faqItem('docs.office.faq.q2', 'docs.office.faq.a2'))
  }

  items.push(faqItem('docs.faq.q3', 'docs.faq.a3'))
  items.push(
    faqItem(
      'docs.faq.q4',
      product === 'office' ? 'docs.office.faq.a4' : 'docs.faq.a4',
    ),
  )
  if (product === 'desktop') items.push(faqItem('docs.faq.q5', 'docs.faq.a5'))
  items.push(faqItem('docs.faq.q6', 'docs.faq.a6'))

  return `${heading(2, 'docs.nav.faq', 'faq')}\n    ${items.join('\n    ')}`
}

function contactSection() {
  return `${heading(2, 'docs.nav.contact', 'contact')}\n    <p>${t(`docs.${product}.contact.p`)}</p>`
}

function renderDocs() {
  content.innerHTML = [
    `${heading(2, 'docs.nav.overview', 'overview')}
    <p class="docs-lead">${t('docs.overview.lead')}</p>
    <p>${t('docs.overview.p')}</p>
    <div class="callout"><p>${t('docs.overview.callout')}</p></div>
    <p>${t(`docs.${legacyProduct}.intro`)}</p>`,
    installSection(),
    quickstartSection(),
    dictionarySection(),
    faqSection(),
    contactSection(),
  ].join('\n\n    ')
}

function renderLegal() {
  const scopedKey = product === 'browser' ? `legal.${page}.body` : `legal.${product}.${page}.body`
  const scoped = t(scopedKey)
  let html = scoped === scopedKey ? t(`legal.${page}.body`) : scoped
  if (product === 'browser' && page === 'terms') {
    html = html.replace('href="/privacy.html"', 'href="/browser/privacy.html"')
  }
  content.innerHTML = html
}

function render() {
  if (!content) return
  if (page === 'docs') renderDocs()
  else renderLegal()
  if (page === 'docs') document.dispatchEvent(new Event('productcontent:rendered'))
}

render()
onLocaleChange(render)
