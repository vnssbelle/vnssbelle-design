import { Heading } from '../components/Heading/Heading'
import { Stack } from '../components/Stack/Stack'
import { Text } from '../components/Text/Text'

export const meta = () => [{ title: "Let's talk · Vanessabelle Vasallo" }]

export default function Contact() {
  return (
    <Stack gap={6}>
      <Heading level={1}>Let's talk</Heading>
      <Text>Placeholder. The contact form goes here.</Text>
    </Stack>
  )
}
