import type { Meta, StoryObj } from '@storybook/react-vite'
import { VisuallyHidden } from './VisuallyHidden'

const meta = {
  title: 'Foundations/VisuallyHidden',
  component: VisuallyHidden,
  args: { children: 'case studies' },
} satisfies Meta<typeof VisuallyHidden>

export default meta
type Story = StoryObj<typeof meta>

export const BesideVisibleText: Story = {
  render: (args) => (
    <p>
      3 <VisuallyHidden {...args} /> (a screen reader hears “3 case studies”)
    </p>
  ),
}
