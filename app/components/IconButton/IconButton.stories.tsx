import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from './IconButton'

const meta = {
  title: 'Actions/IconButton',
  component: IconButton,
  args: { icon: 'copy', label: 'Copy link' },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Quiet: Story = {}
export const Primary: Story = { args: { variant: 'primary', icon: 'arrow', label: 'Next' } }
export const Disabled: Story = { args: { disabled: true } }
