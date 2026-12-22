import { Link, NavLink } from 'react-router'
import { site } from '../../../content/site'
import { glideToSection } from '../../lib/smooth-scroll'
import { AppearanceMenu } from '../AppearanceMenu/AppearanceMenu'
import { ButtonLink } from '../Button/Button'
import { Text } from '../Text/Text'
import styles from './SiteSidebar.module.css'

const { talk, about } = site.actions

/** A sidebar on wide screens, and a slim top bar on narrow ones. */
export function SiteSidebar() {
  return (
    <header className={styles.sidebar}>
      <div>
        <Link to="/" className={styles.wordmark}>
          {site.name}
        </Link>
        <Text tone="muted" className={styles.wideOnly}>
          {site.title}
        </Text>
      </div>
      <nav aria-label="Main">
        <ul className={styles.links}>
          {site.nav.map(({ to, label }) => (
            <li key={to}>
              {to.includes('#') ? (
                // A section, not a page, so it is never the "current page".
                <Link to={to} className={styles.link} onClick={() => glideToSection(to)}>
                  {label}
                </Link>
              ) : (
                <NavLink to={to} className={styles.link}>
                  {label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className={`${styles.actions} ${styles.wideOnly}`}>
        <ButtonLink to={talk.to}>{talk.label}</ButtonLink>
        <ButtonLink variant="secondary" to={about.to} onClick={() => glideToSection(about.to)}>
          {about.label}
        </ButtonLink>
      </div>
      <div className={styles.end}>
        <AppearanceMenu />
      </div>
    </header>
  )
}
