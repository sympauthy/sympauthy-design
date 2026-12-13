import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, postcssIsolateStyles } from 'vitepress'
import type { Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { sympauthyCodeTheme } from './code-theme.ts'

const base = '/sympauthy-design/'
const publicDir = fileURLToPath(new URL('../public', import.meta.url))

/**
 * GitHub Pages answers a folder of pages/public with its index.html (/theme-builder/); Vite's dev
 * server serves public files by exact path only, and shows VitePress's 404 instead. Do the same
 * as Pages in dev.
 */
function publicFolderIndex(): Plugin {
  return {
    name: 'sympauthy:public-folder-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = req.url?.split('?')[0] ?? ''
        if (
          path.startsWith(base) &&
          path.endsWith('/') &&
          existsSync(join(publicDir, path.slice(base.length), 'index.html'))
        ) {
          req.url = `${path}index.html`
        }
        next()
      })
    }
  }
}

export default defineConfig({
  title: 'SympAuthy Design',
  description: 'The design system of SympAuthy: tokens, components and branding.',
  base,
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.ico`, sizes: '32x32' }],
    ['link', { rel: 'icon', href: `${base}favicon.svg`, type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
    ['meta', { name: 'theme-color', content: '#7B1E3A' }],
    // tokens.css follows the device unless the page pins a theme: the site's switch is that pin.
    [
      'script',
      {},
      `(() => {
        const root = document.documentElement
        const sync = () => (root.dataset.theme = root.classList.contains('dark') ? 'dark' : 'light')
        sync()
        new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['class'] })
      })()`
    ]
  ],
  markdown: {
    theme: { light: sympauthyCodeTheme, dark: sympauthyCodeTheme }
  },
  vite: {
    // A demo inside `.vp-raw` is drawn with the apps' styles alone: the site's own would draw a
    // table of records as prose.
    css: { postcss: { plugins: [postcssIsolateStyles({ includeFiles: [/vp-doc\.css/] })] } },
    // Tailwind compiles the live component demos; the pages themselves use VitePress's theme.
    plugins: [tailwindcss(), publicFolderIndex()],
    // vue-i18n's bundler build reads these flags, as the apps' build plugin sets them: the
    // composition mode alone, and the message compiler kept for the package's plain messages.
    define: {
      __VUE_I18N_LEGACY_API__: false,
      __VUE_I18N_FULL_INSTALL__: true,
      __INTLIFY_DROP_MESSAGE_COMPILER__: false,
      __INTLIFY_PROD_DEVTOOLS__: false
    }
  },
  themeConfig: {
    logo: { src: '/logo.svg', alt: '' },
    siteTitle: 'Symp<span class="wordmark-strong">Authy</span> Design',

    nav: [
      { text: 'Foundations', link: '/foundations/', activeMatch: '^/foundations/' },
      { text: 'Components', link: '/components/' },
      { text: 'Using in the apps', link: '/using-in-apps' },
      { text: 'Branding', link: '/branding' },
      { text: 'SympAuthy', link: 'https://sympauthy.github.io/' }
    ],

    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Flow pages', link: '/flow' },
          { text: 'Admin panel', link: '/admin' },
          { text: 'Using in the apps', link: '/using-in-apps' },
          { text: 'Branding a deployment', link: '/branding' }
        ]
      },
      {
        text: 'Foundations',
        items: [
          { text: 'Overview', link: '/foundations/' },
          { text: 'Content', link: '/foundations/content' },
          { text: 'Color', link: '/foundations/color' },
          { text: 'Themes', link: '/foundations/themes' },
          { text: 'Type', link: '/foundations/type' },
          { text: 'Spacing', link: '/foundations/spacing' },
          { text: 'Control height', link: '/foundations/control-height' },
          { text: 'Shape', link: '/foundations/shape' },
          { text: 'Focus, states and motion', link: '/foundations/focus' },
          { text: 'Focus management', link: '/foundations/focus-management' },
          { text: 'Layout', link: '/foundations/layout' },
          { text: 'Navigation', link: '/foundations/navigation' },
          { text: 'Iconography', link: '/foundations/iconography' },
          { text: 'The mark', link: '/foundations/mark' }
        ]
      },
      {
        text: 'Common',
        items: [
          { text: 'Alert', link: '/components/alert' },
          { text: 'AppShell', link: '/components/app-shell' },
          { text: 'BrandLogo', link: '/components/brand-logo' },
          { text: 'Breadcrumb', link: '/components/breadcrumb' },
          { text: 'Button', link: '/components/button' },
          { text: 'Card', link: '/components/card' },
          { text: 'Combobox', link: '/components/combobox' },
          { text: 'ConfirmDialog', link: '/components/confirm-dialog' },
          { text: 'CopyableValue', link: '/components/copyable-value' },
          { text: 'Dialog', link: '/components/dialog' },
          { text: 'Disclosure', link: '/components/disclosure' },
          { text: 'EmptyValue', link: '/components/empty-value' },
          { text: 'ErrorSummary', link: '/components/error-summary' },
          { text: 'Field', link: '/components/field' },
          { text: 'Link', link: '/components/link' },
          { text: 'Listbox', link: '/components/listbox' },
          { text: 'LoadingState', link: '/components/loading-state' },
          { text: 'Menu', link: '/components/menu' },
          { text: 'Pagination', link: '/components/pagination' },
          { text: 'Popover', link: '/components/popover' },
          { text: 'RadioGroup', link: '/components/radio-group' },
          { text: 'RecordLink', link: '/components/record-link' },
          { text: 'RecordPage', link: '/components/record-page' },
          { text: 'Sidebar', link: '/components/sidebar' },
          { text: 'Skeleton', link: '/components/skeleton' },
          { text: 'Spinner', link: '/components/spinner' },
          { text: 'Stepper', link: '/components/stepper' },
          { text: 'Table', link: '/components/table' },
          { text: 'TableEnd', link: '/components/table-end' },
          { text: 'TableFilters', link: '/components/table-filters' },
          { text: 'TableSort', link: '/components/table-sort' },
          { text: 'TableTime', link: '/components/table-time' },
          { text: 'TableTimeRange', link: '/components/table-time-range' },
          { text: 'Tabs', link: '/components/tabs' },
          { text: 'Tag', link: '/components/tag' },
          { text: 'TagsInput', link: '/components/tags-input' },
          { text: 'Tooltip', link: '/components/tooltip' }
        ]
      },
      {
        text: 'Flow',
        items: [
          { text: 'AuthCard', link: '/components/auth-card' },
          { text: 'BackButton', link: '/components/back-button' },
          { text: 'CodeInput', link: '/components/code-input' },
          { text: 'ConfirmRequest', link: '/components/confirm-request' }
        ]
      },
      {
        text: 'Admin',
        items: [{ text: 'ActionsDropdown', link: '/components/actions-dropdown' }]
      }
    ],

    socialLinks: [{ icon: 'github', link: 'https://github.com/sympauthy/sympauthy-design' }],

    search: { provider: 'local' }
  }
})
