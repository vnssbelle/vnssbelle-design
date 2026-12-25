import { toolkit } from '../../content/home'
import { site } from '../../content/site'
import { Container } from '../components/Container/Container'
import { Heading } from '../components/Heading/Heading'
import { Stack } from '../components/Stack/Stack'
import { Text } from '../components/Text/Text'
import { Toolkit } from '../components/Toolkit/Toolkit'

export const meta = () => [
  { title: `About · ${site.name}` },
  { name: 'description', content: site.summary },
]

export default function About() {
  return (
    <Stack gap={16}>
      <Stack gap={6}>
        <Heading level={1} size="2xl">
          About
        </Heading>
        <Container width="prose" style={{ marginInline: 0 }}>
          <Text size="lg">{site.summary}</Text>
        </Container>
      </Stack>
      <Stack as="section" gap={6} aria-labelledby="toolkit">
        <Heading level={2} size="xl" id="toolkit">
          Toolkit
        </Heading>
        <Toolkit groups={toolkit} />
      </Stack>
    </Stack>
  )
}
