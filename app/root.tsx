import { useEffect, type ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router'
import { SiteFooter } from './components/SiteFooter/SiteFooter'
import { SiteSidebar } from './components/SiteSidebar/SiteSidebar'
import { SkipLink } from './components/SkipLink/SkipLink'
import { appearanceScript } from './lib/theme'
import './styles/global.css'

export function Layout({ children }: { children: ReactNode }) {
  return (
    // The script below sets data attributes before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script dangerouslySetInnerHTML={{ __html: appearanceScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        <SkipLink />
        <div className="shell">
          <SiteSidebar />
          <div className="shell-content">
            <main id="main" tabIndex={-1}>
              <div className="page">{children}</div>
            </main>
            <SiteFooter />
          </div>
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function Root() {
  const { hash, key } = useLocation()

  // Links to a section scroll by themselves. Move focus too, so that keyboard
  // and screen reader users continue from there.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.focus({ preventScroll: true })
  }, [hash, key])

  return <Outlet />
}
