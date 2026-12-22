import { site } from '../../../content/site'
import { Text } from '../Text/Text'
import styles from './Intro.module.css'

/** Who this is, in a few lines. The words are in `content/site.ts`. */
export function Intro() {
  return (
    <div className={styles.intro}>
      {/* Looks like a heading, but isn't one: it repeats on every page. */}
      <Text size="lg" className={styles.title}>
        {site.title}
      </Text>
      <Text>{site.summary}</Text>
    </div>
  )
}
