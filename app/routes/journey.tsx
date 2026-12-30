import { chapters, stats, today } from '../../content/journey'
import { site } from '../../content/site'
import { Heading } from '../components/Heading/Heading'
import { Journey } from '../components/Journey/Journey'
import { Stack } from '../components/Stack/Stack'
import { StatTile } from '../components/StatTile/StatTile'
import styles from './journey.module.css'

export const meta = () => [
  { title: `Journey · ${site.name}` },
  {
    name: 'description',
    content: `How ${site.name} went from web development to design engineering, in four chapters.`,
  },
]

export default function JourneyPage() {
  return (
    <Stack gap={16}>
      <Heading level={1} size="2xl">
        Journey
      </Heading>
      <Journey chapters={chapters} />
      <Stack as="section" gap={6} aria-labelledby="today">
        <Heading level={2} size="xl" id="today">
          {today}
        </Heading>
        <ul className={styles.stats}>
          {stats.map(({ value, label }) => (
            <li key={label}>
              <StatTile value={value} label={label} />
            </li>
          ))}
        </ul>
      </Stack>
    </Stack>
  )
}
