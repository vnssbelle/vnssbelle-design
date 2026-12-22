import { Link, NavLink } from 'react-router'
import { site } from '../../../content/site'
import { cx } from '../../lib/cx'
import { glideToSection } from '../../lib/smooth-scroll'
import { AppearanceMenu } from '../AppearanceMenu/AppearanceMenu'
import { ContactLinks } from '../ContactLinks/ContactLinks'
import { Intro } from '../Intro/Intro'
import { Logo } from '../Logo/Logo'
import { MainActions } from '../MainActions/MainActions'
import styles from './SiteSidebar.module.css'

/** A sidebar on wide screens, and a slim top bar on narrow ones. */
export function SiteSidebar() {
  return (
    <header className={styles.sidebar}>
      <Link to="/" className={styles.logo}>
        <Logo />
      </Link>
      {/* The sidebar's buttons and the work beside it do this job on wide screens. */}
      <nav aria-label="Main" className={styles.narrowOnly}>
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
      <div className={styles.wideOnly}>
        <Intro />
      </div>
      <div className={cx(styles.actions, styles.wideOnly)}>
        <MainActions />
      </div>
      <div className={styles.end}>
        <div className={styles.wideOnly}>
          <ContactLinks />
        </div>
        <AppearanceMenu />
      </div>
    </header>
  )
}
