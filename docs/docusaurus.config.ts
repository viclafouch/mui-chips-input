import { themes } from 'prism-react-renderer'
import type { Options } from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { llms } from './plugins/llms'
import { viewAsMarkdown } from './plugins/view-as-markdown'

const baseUrl = '/mui-chips-input/'
const htmlThatSimpleParsersCanRead = { swcHtmlMinimizer: false }

export default {
  title: 'MUI chips input',
  tagline: 'A chips input designed for the React library MUI',
  url: 'https://viclafouch.github.io',
  baseUrl,
  future: { v4: true, faster: htmlThatSimpleParsersCanRead },
  favicon: 'img/favicon.ico',
  organizationName: 'viclafouch',
  projectName: 'mui-chips-input',
  deploymentBranch: 'gh-pages',
  trailingSlash: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },

  plugins: [llms],

  presets: [
    [
      'classic',
      {
        blog: false,
        theme: {
          customCss: './src/css/custom.css'
        },
        docs: {
          sidebarPath: './sidebars.ts',
          remarkPlugins: [[viewAsMarkdown, { baseUrl }]]
        }
      } satisfies Options
    ]
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark'
    },
    navbar: {
      title: 'MUI chips input',
      logo: {
        alt: 'MUI chips input',
        src: 'img/logo.png'
      },
      items: [
        {
          type: 'doc',
          docId: 'getting-started',
          position: 'left',
          label: 'Documentation'
        },
        {
          href: 'https://viclafouch.github.io/mui-chips-input/llms.txt',
          label: 'llms.txt',
          position: 'right'
        },
        {
          href: 'https://github.com/viclafouch/mui-chips-input',
          label: 'GitHub',
          position: 'right'
        },
        {
          href: 'https://www.npmjs.com/package/mui-chips-input',
          label: 'NPM',
          position: 'right'
        }
      ]
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} by Victor de la Fouchardiere`
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula
    }
  }
} satisfies Config
