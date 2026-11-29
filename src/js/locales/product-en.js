export default {
  'meta.docs.browser.title': 'Browser Extension Docs · CVL Chinese Variants Linter',
  'meta.docs.browser.desc': 'CVL browser extension docs: installation, per-site checking, dictionary customization and FAQ. Text stays on your device.',
  'meta.privacy.browser.title': 'Privacy Policy · CVL Browser Extension',
  'meta.privacy.browser.desc': 'Privacy policy for the CVL browser extension: per-site permissions, local storage and no network requests.',
  'meta.terms.browser.title': 'Terms of Service · CVL Browser Extension',
  'meta.terms.browser.desc': 'Terms of service for the CVL browser extension: scope, reference-only suggestions, acceptable use and disclaimers.',

  'meta.docs.macos.title': 'macOS App Docs · CVL Chinese Variants Linter',
  'meta.docs.macos.desc': 'CVL macOS app docs: install and permissions, menu bar usage, dictionary customization and FAQ. Text is processed in memory.',
  'meta.privacy.macos.title': 'Privacy Policy · CVL macOS App',
  'meta.privacy.macos.desc': 'Privacy policy for the CVL macOS app: Accessibility and Input Monitoring permissions, in-memory processing and no network access.',
  'meta.terms.macos.title': 'Terms of Service · CVL macOS App',
  'meta.terms.macos.desc': 'Terms of service for the CVL macOS app: scope, reference-only suggestions, replacement behavior, permissions and disclaimers.',

  'meta.docs.ms-office.title': 'Office Add-in Docs · CVL Chinese Variants Linter',
  'meta.docs.ms-office.desc': 'CVL Office add-in docs: scanning in the Word task pane, item-by-item replacement, dictionaries and FAQ. Content is never uploaded.',
  'meta.privacy.ms-office.title': 'Privacy Policy · CVL Office Add-in',
  'meta.privacy.ms-office.desc': 'Privacy policy for the CVL Office add-in: local-only document checks, task-pane storage and no network requests.',
  'meta.terms.ms-office.title': 'Terms of Service · CVL Office Add-in',
  'meta.terms.ms-office.desc': 'Terms of service for the CVL Office add-in: scope, unofficial status, reference-only suggestions, data and disclaimers.',

  'page.docs.browser': 'Browser Extension Docs',
  'page.privacy.browser': 'Browser Extension Privacy Policy',
  'page.terms.browser': 'Browser Extension Terms of Service',
  'page.docs.macos': 'macOS App Docs',
  'page.privacy.macos': 'macOS App Privacy Policy',
  'page.terms.macos': 'macOS App Terms of Service',
  'page.docs.ms-office': 'Office Add-in Docs',
  'page.privacy.ms-office': 'Office Add-in Privacy Policy',
  'page.terms.ms-office': 'Office Add-in Terms of Service',

  'product.browser': 'Browser extension',
  'product.macos': 'macOS app',
  'product.ms-office': 'Office add-in',

  'docs.product.quick.s2p': 'Open the product’s settings and select the target Chinese region. See the product-specific notes below for more options.',
  'docs.browser.dict.intro': 'The browser extension offers allowed terms and custom pairs, stored separately per target region so one dictionary does not affect all regions.',
  'docs.macos.dict.intro': 'The macOS app offers global allowed words and custom pairs, stored separately per target region; import and export use the same format as the browser extension.',
  'docs.ms-office.dict.intro': 'The Word add-in offers custom pairs and allowed terms, stored separately per target convention; import and export use the same format as the browser extension.',
  'docs.macos.install.note': 'On first launch, grant the Accessibility permission. Global shortcuts also require Input Monitoring. The app stays out of the Dock and can be set to launch at login.',
  'docs.ms-office.install.note': 'Requires Microsoft 365 or Office 2021 and later. For now, follow the repository instructions to try it; the add-in appears on the Word Home tab.',
  'docs.macos.faq.q2': 'Why does the app need Accessibility access?',
  'docs.macos.faq.a2': 'Live checking reads the text, caret and character positions of the current input field to draw marks on issues. You can revoke the permission at any time in System Settings.',
  'docs.ms-office.faq.q2': 'Which Word versions are supported?',
  'docs.ms-office.faq.a2': 'Microsoft 365 or Office 2021 and later. Office.js has no API for live squiggles, so you need to start a scan manually from the task pane.',
  'docs.ms-office.faq.a4': 'Use “Ignore” on an item in the results list. To stop flagging it permanently, add the word to your allow terms. Allow terms are stored per target convention.',
  'docs.macos.quick.s3p': 'Type or paste in an input field to see marks and suggestion popovers; use number keys or Tab to replace issues one by one. For apps that do not expose text, use the global shortcut on a selection.',
  'docs.ms-office.quick.s3p': 'Click “Scan document” or “Scan selection” in the task pane. Results are listed item by item; click one to jump to it in the document, then replace, ignore or allow it.',
  'docs.browser.contact.p': `Get help on <a href="https://github.com/amlzq/chinese-variants-linter/issues" target="_blank" rel="noopener noreferrer">GitHub issues</a>, or email <a href="mailto:support@zeaon.dev">support@zeaon.dev</a>.`,
  'docs.macos.contact.p': `Get help on <a href="https://github.com/amlzq/cvl-for-mac/issues" target="_blank" rel="noopener noreferrer">GitHub issues</a>, or email <a href="mailto:support@zeaon.dev">support@zeaon.dev</a>.`,
  'docs.ms-office.contact.p': `Get help on <a href="https://github.com/amlzq/cvl-for-office/issues" target="_blank" rel="noopener noreferrer">GitHub issues</a>, or email <a href="mailto:support@zeaon.dev">support@zeaon.dev</a>.`,

  'legal.macos.privacy.body': `<p><strong>The app does not connect to the network, uploads no text, and does not collect, transmit, or sell user data.</strong></p>
<ul>
  <li><strong>What it reads</strong>: once you grant the Accessibility permission, the app reads only the text, caret position and character positions of the <strong>currently focused text field</strong>, to check Chinese script and regional wording and to draw marks under problems.</li>
  <li><strong>Shortcuts</strong>: global shortcuts require the Input Monitoring permission to recognise your configured shortcuts, suggestion popup keys, paste actions and whether an input method is composing. The app <strong>does not record</strong> what you type.</li>
  <li><strong>Clipboard</strong>: “Check selection” and “Convert selection” simulate copy and paste and briefly use the clipboard. Your original clipboard is restored afterwards.</li>
  <li><strong>What it does not read</strong>: password fields (secure text fields) are never read, checked or displayed. Apps you turn off in Settings are not read either.</li>
  <li><strong>Local processing</strong>: text is used in memory on your Mac only for detection, then discarded. It is not written to disk. There is no analytics, advertising or crash reporting.</li>
  <li><strong>Local storage</strong>: settings, allowed words and custom pairs are stored in the app’s local preferences. Exported dictionary files are yours to keep.</li>
</ul>
<h3>Revoking permissions</h3>
<p>You can revoke Accessibility and Input Monitoring at any time in System Settings → Privacy &amp; Security. Checking stops working afterwards.</p>
<h3>Contact</h3>
<p>Having trouble? Open an issue on <a href="https://github.com/amlzq/cvl-for-mac/issues" target="_blank" rel="noopener noreferrer">GitHub</a> or email <a href="mailto:support@zeaon.dev">support@zeaon.dev</a>.</p>`,
  'legal.macos.terms.body': `<p>These terms apply to the macOS desktop version of Chinese Variants Linter (“the app”). By using the app you agree to them.</p>
<h3>1. Service</h3>
<p>The app checks, on your Mac, whether Chinese character forms and regional wording match your target convention, and offers marks, suggestions and in-place replacement.</p>
<h3>2. Suggestions are advisory</h3>
<p>Detection is dictionary- and rule-based and may miss issues or flag correct text, especially items marked “may depend on context”. Review suggestions before accepting them; have important documents checked by a qualified person.</p>
<h3>3. Replacement</h3>
<p>Replacement selects the text and simulates a paste, briefly using the clipboard. Undo (⌘Z) may behave differently in some apps. Re-check important documents after replacing.</p>
<h3>4. Permissions</h3>
<p>The app needs Accessibility (and Input Monitoring for shortcuts) to work. You can revoke them at any time in System Settings. See the <a href="/macos/privacy.html">Privacy Policy</a>.</p>
<h3>5. No warranty</h3>
<p>The app is provided “as is”, without warranty of any kind, express or implied. To the maximum extent permitted by law, the author is not liable for any loss arising from its use.</p>
<h3>6. License and third-party components</h3>
<p>The source code is released under the MIT License. OpenCC dictionary data follows its own Apache-2.0 license.</p>
<h3>7. Changes</h3>
<p>Updated terms will show a new date in the app; continued use means you accept them.</p>
<h3>Contact</h3>
<p>Having trouble? Open an issue on <a href="https://github.com/amlzq/cvl-for-mac/issues" target="_blank" rel="noopener noreferrer">GitHub</a> or email <a href="mailto:support@zeaon.dev">support@zeaon.dev</a>.</p>`,

  'legal.ms-office.privacy.body': `<p><strong>The add-in does not connect to the network, uploads no document content, and does not collect, transmit, or sell user data.</strong></p>
<ul>
  <li><strong>What it reads</strong>: only when you click “Scan document” or “Scan selection” does the add-in read the document body (including tables) and the headers/footers, footnotes or endnotes you opted into, through Word’s APIs, for local checks. Text boxes and comments are out of scope.</li>
  <li><strong>What it writes</strong>: only “Replace” and “Highlight” modify the document, and both can be undone in Word. “Clear marks” removes only the teal highlights added by this add-in.</li>
  <li><strong>Local storage</strong>: settings, user dictionaries and UI language are kept in the task pane’s <code>localStorage</code>. “Ignore” lasts only for the current panel session; use “Allow” to stop flagging a term permanently.</li>
  <li><strong>No network requests</strong>: there are no accounts, telemetry, ads or third-party services, and document content never leaves your machine.</li>
</ul>
<h3>Feedback link</h3>
<p>Only when you click a feedback link does the add-in open the project’s GitHub Issues page in a new tab; that page is subject to GitHub’s privacy policy.</p>
<h3>Contact</h3>
<p>Having trouble? Get help on <a href="https://github.com/amlzq/cvl-for-office/issues" target="_blank" rel="noopener noreferrer">GitHub Issues</a> or email <a href="mailto:support@zeaon.dev">support@zeaon.dev</a>.</p>`,
  'legal.ms-office.terms.body': `<p>These terms apply to CVL for Office (a Word task-pane add-in, “the add-in”). It is an unofficial project, not affiliated with Microsoft.</p>
<h3>1. Service</h3>
<p>The add-in checks, in a Word task pane, for differences in character form and regional wording between Simplified, Traditional (Taiwan), Traditional (Hong Kong) and General Traditional Chinese. It offers manual scans, item-by-item replacement, Track Changes replacement and user dictionaries. All checks run on your device.</p>
<h3>2. Suggestions are advisory</h3>
<p>Results come from built-in rules and your user dictionary and can miss issues or flag correct text. “Replace all” handles only high-confidence items; items marked “needs confirmation” require individual review. Check important documents with a qualified person.</p>
<h3>3. How you may use it</h3>
<ul>
  <li>You choose the scope, target convention and whether to replace using Track Changes, and decide which suggestions to accept.</li>
  <li>Do not use the add-in for anything unlawful, and do not try to disrupt how it works.</li>
  <li>You are responsible for dictionary files you import; make sure you have the right to use their contents.</li>
</ul>
<h3>4. Your data</h3>
<p>The add-in does not collect, transmit or sell your data. Document content is never uploaded; settings and dictionaries stay in task-pane local storage. See the <a href="/ms-office/privacy.html">Privacy Policy</a>.</p>
<h3>5. Open source and third-party components</h3>
<p>The add-in is open source under the MIT License; the source and full license are in the project repository. Script conversion uses open-source components such as OpenCC, whose license notices ship with the project.</p>
<h3>6. Disclaimer and limitation of liability</h3>
<p>The add-in is provided “as is” and “as available”, without warranty of any kind, express or implied. To the maximum extent permitted by law, the developer is not liable for any direct or indirect loss arising from use of, or inability to use, the add-in.</p>
<h3>7. Changes and termination</h3>
<p>We may update these terms or the features in new versions; continued use means you accept them. You can stop at any time and remove the add-in.</p>
<h3>Contact</h3>
<p>Having trouble? Get help on <a href="https://github.com/amlzq/cvl-for-office/issues" target="_blank" rel="noopener noreferrer">GitHub Issues</a> or email <a href="mailto:support@zeaon.dev">support@zeaon.dev</a>.</p>`,
}
