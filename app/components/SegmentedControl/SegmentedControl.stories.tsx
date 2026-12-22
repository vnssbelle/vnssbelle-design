import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { SegmentedControl } from './SegmentedControl'

const options = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
]

const meta = {
  title: 'Actions/SegmentedControl',
  component: SegmentedControl,
  args: { label: 'Size', options, value: 'medium', onValueChange: () => {} },
  render: function Controlled(args) {
    const [value, setValue] = useState(args.value)
    return (
      <div style={{ maxWidth: '22rem' }}>
        <SegmentedControl {...args} value={value} onValueChange={setValue} />
      </div>
    )
  },
} satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const TwoOptions: Story = { args: { options: options.slice(0, 2) } }
