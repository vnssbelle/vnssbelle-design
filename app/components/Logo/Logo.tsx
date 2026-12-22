import { site } from '../../../content/site'
import styles from './Logo.module.css'
import logo from './logo.svg?no-inline'

/** The lettered name. It fills the width or height its parent gives it. */
export function Logo() {
  return (
    <svg viewBox="44 28 2044 812" className={styles.logo} role="img" aria-label={site.name}>
      <use href={`${logo}#name`} />
      <use href={`${logo}#star`} className={styles.star} />
    </svg>
  )
}
