import type { Chapter } from '../../../content/journey'
import { Heading } from '../Heading/Heading'
import { JourneyGraphic } from '../JourneyGraphic/JourneyGraphic'
import { Stack } from '../Stack/Stack'
import { Text } from '../Text/Text'
import styles from './Journey.module.css'

/** Career chapters in order, each with its own picture. */
export function Journey({ chapters }: { chapters: readonly Chapter[] }) {
  return (
    <ol className={styles.chapters}>
      {chapters.map(({ years, title, role, text, picture }) => (
        <li key={title} className={styles.chapter}>
          <div className={styles.picture}>
            <JourneyGraphic picture={picture} />
          </div>
          <Stack gap={3} className={styles.words}>
            <Text size="sm" tone="muted">
              {years}
            </Text>
            <Heading level={2} size="xl">
              {title}
            </Heading>
            <Text weight="bold">{role}</Text>
            <Text>{text}</Text>
          </Stack>
        </li>
      ))}
    </ol>
  )
}
