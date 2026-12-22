import { Link } from '../Link/Link'
import { Text } from '../Text/Text'
import styles from './SiteFooter.module.css'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Text size="sm">
        This site runs on its own design system. <Link to="/system">See how it works</Link>
      </Text>
    </footer>
  )
}
