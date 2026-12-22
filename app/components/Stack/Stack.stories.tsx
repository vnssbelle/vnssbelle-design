import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from '../Tag/Tag'
import { Stack } from './Stack'

const meta = {
  title: 'Foundations/Stack',
  component: Stack,
  args: {
    align: 'start',
    children: ['One', 'Two', 'Three'].map((name) => <Tag key={name}>{name}</Tag>),
  },
} satisfies Meta<typeof Stack>

export default meta
type Story = StoryObj<typeof meta>

export const Column: Story = {}
export const Row: Story = { args: { direction: 'row' } }
export const Tight: Story = { args: { direction: 'row', gap: 1 } }
export const Roomy: Story = { args: { gap: 8 } }
