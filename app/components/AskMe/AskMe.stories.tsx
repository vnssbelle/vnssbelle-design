import type { Meta, StoryObj } from '@storybook/react-vite'
import { AskMe } from './AskMe'

const meta = {
  title: 'Site/AskMe',
  component: AskMe,
} satisfies Meta<typeof AskMe>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
