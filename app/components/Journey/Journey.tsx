import type { Chapter } from '../../../content/journey'
import { Heading } from '../Heading/Heading'
import { JourneyGraphic } from '../JourneyGraphic/JourneyGraphic'
import { Stack } from '../Stack/Stack'
import { Text } from '../Text/Text'
import styles from './Journey.module.css'
import { useActiveChapter } from './use-active-chapter'

/**
 * Career chapters in order. With room to spare, one pinned picture rearranges
 * itself as you scroll. Otherwise each chapter has its own still picture.
 */
export function Journey({ chapters }: { chapters: readonly Chapter[] }) {
  const { ref, active } = useActiveChapter()

  return (
    <div className={styles.journey}>
      <div className={styles.stage}>
        <JourneyGraphic picture={chapters[active].picture} animated />
      </div>
      <ol className={styles.chapters} ref={ref}>
        {chapters.map(({ years, title, role, text, picture }, index) => (
          <li key={title} className={styles.chapter} data-active={index === active}>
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
    </div>
  )
}
