import Link from '@docusaurus/Link'
import clsx from 'clsx'

import { APPS } from '@site/src/data/apps'

export default function NotFoundContent({ className }: { className?: string }) {
  return (
    <main className={clsx('container notFound', className)}>
      <h1>There's no page at this address</h1>
      <p>The link may be old, or the address may have a typo. These pages do exist:</p>
      <ul>
        {APPS.map((a) => (
          <li key={a.slug}>
            <Link to={`/${a.slug}`}>{a.name}</Link>
          </li>
        ))}
        <li>
          <Link to="/privacy">Privacy</Link>
        </li>
        <li>
          <Link to="/support">Support</Link>
        </li>
      </ul>
      <p>
        <Link to="/">Back to all apps</Link>
      </p>
    </main>
  )
}
