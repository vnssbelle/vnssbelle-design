import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from './Text'

const meta = {
  title: 'Foundations/Text',
  component: Text,
  args: { children: 'Figtree keeps long passages easy to read.' },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Large: Story = { args: { size: 'lg' } }
export const Small: Story = { args: { size: 'sm' } }
export const Muted: Story = { args: { tone: 'muted' } }
export const Danger: Story = { args: { tone: 'danger', children: 'That address does not look right.' } }
export const Success: Story = { args: { tone: 'success', children: 'Message sent.' } }
export const Bold: Story = { args: { weight: 'bold' } }
