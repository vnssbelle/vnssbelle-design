import { Link, NavLink } from 'react-router'
import { AppearanceMenu } from '../AppearanceMenu/AppearanceMenu'
import styles from './SiteHeader.module.css'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/system', label: 'System' },
  { to: '/about', label: 'About' },
]

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        vnssbelle
      </Link>
      <nav aria-label="Main">
        <ul className={styles.links}>
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={styles.link}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <AppearanceMenu />
    </header>
  )
}
