import type { Meta, StoryObj } from '@storybook/react-vite'
import { Link } from '../Link/Link'
import { Text } from '../Text/Text'
import { Callout } from './Callout'

const meta = {
  title: 'Content/Callout',
  component: Callout,
  args: {
    title: 'Worth knowing',
    children: (
      <Text>
        Every tone has its own icon and title. <Link to="/system">Read about colour</Link>
      </Text>
    ),
  },
} satisfies Meta<typeof Callout>

export default meta
type Story = StoryObj<typeof meta>

export const Note: Story = {}
export const Highlight: Story = { args: { tone: 'highlight', title: 'The big idea' } }
export const Success: Story = { args: { tone: 'success', title: 'What worked' } }
export const Danger: Story = { args: { tone: 'danger', title: 'What went wrong' } }
