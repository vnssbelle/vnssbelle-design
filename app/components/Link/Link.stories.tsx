import type { Meta, StoryObj } from '@storybook/react-vite'
import { Link } from './Link'

const meta = {
  title: 'Foundations/Link',
  component: Link,
  args: { to: '/work', children: 'See the work' },
} satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

export const Internal: Story = {}
export const External: Story = {
  args: { to: 'https://www.w3.org/WAI/', children: 'Accessibility guidance' },
}
