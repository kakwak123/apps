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
  i18n: { defaultLocale: 'en', locales: ['en'] },
  markdown: { mermaid: true, hooks: { onBrokenMarkdownLinks: 'throw' } },
  themes: ['@docusaurus/theme-mermaid'],
  // Structured data for search engines (schema.org WebSite).
  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Kakwak Apps',
        url: 'https://kakwak123.github.io/apps/',
        description: 'The Android apps Kakwak is building and getting ready to release.',
      }),
    },
  ],
  presets: [
    [
      'classic',
      {
        // No sidebar: the pages fit in the navbar and footer.
        docs: { sidebarPath: false, routeBasePath: '/', breadcrumbs: false },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    // Shown when a page link is shared (Open Graph and Twitter card), unless the page sets its own image.
    image: 'img/social-card.png',
    colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
    navbar: {
      title: 'Kakwak',
      logo: { alt: '', src: 'img/favicon.svg', width: 26, height: 26 },
      items: [
        { to: '/singk', label: 'SingK', position: 'left' },
        { to: '/bucket', label: 'Fishing Bucket', position: 'left' },
        { to: '/tile-designer', label: 'Tile Floor Designer', position: 'left' },
        { to: '/progress', label: 'Progress', position: 'right' },
        { to: '/projects', label: 'Everything else', position: 'right' },
        { to: '/guides', label: 'Building with Claude', position: 'right' },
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
          title: 'More',
          items: [
            { label: 'Progress (updated daily)', to: '/progress' },
            { label: 'Everything else', to: '/projects' },
            { label: 'AI Office', to: '/ai-office' },
            { label: 'Building with Claude', to: '/guides' },
            { label: 'Every way I build', to: '/guides/build-methods' },
            { label: 'How the pieces fit together', to: '/guides/architecture' },
            { label: 'From idea to shipped feature', to: '/guides/spec-pipeline' },
            { label: 'Set it up yourself', to: '/guides/setup' },
            { label: 'Rules that keep agents honest', to: '/guides/agent-rules' },
            { label: 'Release checklists', to: '/guides/release-checklist' },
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
