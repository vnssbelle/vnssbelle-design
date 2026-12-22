import { Heading } from '../components/Heading/Heading'
import { Stack } from '../components/Stack/Stack'
import { Text } from '../components/Text/Text'

export const meta = () => [
  { title: 'vnssbelle · Design Engineer' },
  { name: 'description', content: 'Designing with intention, building what matters.' },
]

// Each section's real component replaces its placeholder in a later step.
const sections = [
  { id: 'work', title: 'Work', note: 'Placeholder. The work grid goes here.' },
  { id: 'about', title: 'About', note: 'Placeholder. The four chapters go here.' },
  { id: 'toolkit', title: 'Toolkit', note: 'Placeholder. The five toolkit cards go here.' },
]

export default function Home() {
  return (
    <Stack gap={24}>
      <Heading level={1}>Designing with intention, building what matters.</Heading>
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
