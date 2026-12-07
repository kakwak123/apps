import MDXComponents from '@theme-original/MDXComponents'

import AppHero, { Aside } from '@site/src/components/AppHero'

// Lets docs/*.md use <AppHero> and <Aside> without an import line.
export default { ...MDXComponents, AppHero, Aside }
