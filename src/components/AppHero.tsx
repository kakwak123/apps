import clsx from 'clsx'
import type { CSSProperties, ReactNode } from 'react'

import { APPS } from '@site/src/data/apps'

import AppMotif from './AppMotif'
import styles from './AppHero.module.css'

// The coloured header of an app page. It uses the same colours and drawing as
// the app's row on the home page, so the two read as one place.
export default function AppHero({ slug, children }: { slug: string; children?: ReactNode }) {
  const app = APPS.find((a) => a.slug === slug)
  if (!app) throw new Error(`AppHero: no app with slug "${slug}" in src/data/apps.ts`)
  const vars = { '--bg': app.colors.bg, '--name': app.colors.name, '--text': app.colors.text } as CSSProperties
  return (
    <div className={clsx('appHero', styles.hero)} style={vars}>
      <div className={styles.copy}>
        <h1 className={styles.name}>
          {app.name}
          {app.altName && (
            <span className={styles.alt} lang="ko">
              {app.altName}
            </span>
          )}
        </h1>
        <div className={styles.lede}>{children ?? <p>{app.line}</p>}</div>
        <p className={styles.status}>{app.status}</p>
      </div>
      <AppMotif slug={app.slug} className={styles.motif} />
    </div>
  )
}

export function Aside({ children }: { children: ReactNode }) {
  return <aside className="appAside">{children}</aside>
}
