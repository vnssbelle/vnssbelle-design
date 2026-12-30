import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatTile } from './StatTile'

const meta = {
  title: 'Journey/StatTile',
  component: StatTile,
  args: { value: '8+', label: 'years of HTML, CSS and JavaScript' },
} satisfies Meta<typeof StatTile>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
