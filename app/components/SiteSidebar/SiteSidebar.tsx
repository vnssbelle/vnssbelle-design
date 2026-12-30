import { Link, useLocation } from 'react-router'
import { site } from '../../../content/site'
import { AppearanceMenu } from '../AppearanceMenu/AppearanceMenu'
import { AskMe } from '../AskMe/AskMe'
import { ContactLinks } from '../ContactLinks/ContactLinks'
import { Logo } from '../Logo/Logo'
import { Text } from '../Text/Text'
import styles from './SiteSidebar.module.css'

/** `page` on the page itself, `true` on pages inside it, such as a case study. */
function currentState(to: string, pathname: string) {
  const here = pathname.replace(/(?<=.)\/$/, '')
  if (here === to) return 'page'
  // Work is the home page, but case studies live under /work.
  return here.startsWith(to === '/' ? '/work/' : `${to}/`) ? 'true' : undefined
}

/** A sidebar and a line across the top on wide screens. One top bar on narrow ones. */
export function SiteSidebar() {
  const { pathname } = useLocation()
  return (
    <header className={styles.header}>
      <div className={styles.sidebar}>
        <Link to="/" className={styles.name}>
          <Logo />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
            {site.nav.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className={styles.link} aria-current={currentState(to, pathname)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.end}>
          <div className={styles.contact}>
            <ContactLinks />
          </div>
          <div className={styles.appearance}>
            <AppearanceMenu />
          </div>
        </div>
      </div>
      <div className={styles.topline}>
        <Text tone="muted" className={styles.title}>
          {site.title}
        </Text>
        <div className={styles.ask}>
          <AskMe />
        </div>
      </div>
    </header>
  )
}
