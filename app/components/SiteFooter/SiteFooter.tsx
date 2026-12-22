import { ContactLinks } from '../ContactLinks/ContactLinks'
import { Text } from '../Text/Text'
import styles from './SiteFooter.module.css'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.contact}>
        <ContactLinks />
      </div>
      <Text size="sm">
        This site runs on its own design system.
      </Text>
    </footer>
  )
}
