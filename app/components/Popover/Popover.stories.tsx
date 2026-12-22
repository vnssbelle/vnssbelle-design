import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button'
import { Text } from '../Text/Text'
import { Popover } from './Popover'

const meta = {
  title: 'Overlays/Popover',
  component: Popover,
  args: {
    title: 'About this number',
    trigger: <Button variant="quiet">What is this?</Button>,
    children: <Text>Contrast compares how light two colours are, from 1:1 up to 21:1.</Text>,
  },
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Closed: Story = {}
// Kept off the docs page, where it would open on top of everything else.
export const Open: Story = { tags: ['!autodocs'], args: { defaultOpen: true } }
