import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button'
import { Tooltip } from './Tooltip'

const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  args: { label: 'Opens in a new tab', children: <Button>Read more</Button> },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Closed: Story = {}
// Kept off the docs page, where it would open on top of everything else.
export const Open: Story = { tags: ['!autodocs'], args: { defaultOpen: true } }
