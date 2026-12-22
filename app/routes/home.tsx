import { workTiles } from '../../content/home'
import { site } from '../../content/site'
import { Heading } from '../components/Heading/Heading'
import { Intro } from '../components/Intro/Intro'
import { MainActions } from '../components/MainActions/MainActions'
import { Stack } from '../components/Stack/Stack'
import { Text } from '../components/Text/Text'
import { VisuallyHidden } from '../components/VisuallyHidden/VisuallyHidden'
import { WorkGrid } from '../components/WorkGrid/WorkGrid'
import styles from './home.module.css'

export const meta = () => [
  { title: `${site.name} · ${site.title}` },
  { name: 'description', content: site.summary },
]

// Each section's real component replaces its placeholder in a later step.
const sections = [
  { id: 'about', title: 'About', note: 'Placeholder. The four chapters go here.' },
  { id: 'toolkit', title: 'Toolkit', note: 'Placeholder. The five toolkit cards go here.' },
]

export default function Home() {
  return (
    <Stack gap={16}>
      {/* Nothing on screen acts as this page's title, but screen readers expect one. */}
      <VisuallyHidden as="h1">
        {site.name}, {site.title}
      </VisuallyHidden>
      <div className={styles.intro}>
        <Intro />
        <div className={styles.actions}>
          <MainActions />
        </div>
      </div>
      <section aria-label="Work">
        <WorkGrid tiles={workTiles} />
      </section>
      {sections.map(({ id, title, note }) => (
        <Stack as="section" key={id} aria-labelledby={id} style={{ minHeight: '50svh' }}>
          <Heading level={2} id={id} tabIndex={-1}>
            {title}
          </Heading>
          <Text tone="muted">{note}</Text>
        </Stack>
      ))}
    </Stack>
  )
}
