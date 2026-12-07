import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'
import { themes as prismThemes } from 'prism-react-renderer'

const config: Config = {
  title: 'Kakwak Apps',
  tagline: 'Android apps by Kakwak',
  favicon: 'img/favicon.svg',
  url: 'https://kakwak123.github.io',
  baseUrl: '/apps/',
  organizationName: 'kakwak123',
  projectName: 'apps',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    [
      'classic',
      {
        // No sidebar: seven pages fit in the navbar and footer.
        docs: { sidebarPath: false, routeBasePath: '/', breadcrumbs: false },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
    navbar: {
      title: 'Kakwak',
      logo: { alt: '', src: 'img/favicon.svg', width: 26, height: 26 },
      items: [
        { to: '/singk', label: 'SingK', position: 'left' },
        { to: '/bucket', label: 'Fishing Bucket', position: 'left' },
        { to: '/tile-designer', label: 'Tile Floor Designer', position: 'left' },
        { to: '/privacy', label: 'Privacy', position: 'right' },
        { to: '/support', label: 'Support', position: 'right' },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Apps',
          items: [
            { label: 'SingK', to: '/singk' },
            { label: 'Fishing Bucket', to: '/bucket' },
            { label: 'Tile Floor Designer', to: '/tile-designer' },
          ],
        },
        {
          title: 'Fine print',
          items: [
            { label: 'Privacy', to: '/privacy' },
            { label: 'SingK privacy policy', to: '/singk-privacy' },
            { label: 'SingK terms of service', to: '/singk-terms' },
          ],
        },
        {
          title: 'Help',
          items: [{ label: 'Support', to: '/support' }],
        },
      ],
      copyright: 'Kakwak. These apps are still in development and plans can change.',
    },
    prism: { theme: prismThemes.github },
  } satisfies Preset.ThemeConfig,
}

export default config
