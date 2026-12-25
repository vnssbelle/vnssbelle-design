import { site } from '../../content/site'
import { Heading } from '../components/Heading/Heading'
import { Stack } from '../components/Stack/Stack'
import { Text } from '../components/Text/Text'

export const meta = () => [{ title: `Journey · ${site.name}` }]

export default function Journey() {
  return (
    <Stack gap={6}>
      <Heading level={1} size="2xl">
        Journey
      </Heading>
      <Text tone="muted">Placeholder. The four career chapters go here.</Text>
    </Stack>
  )
}
