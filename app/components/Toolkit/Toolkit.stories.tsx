import type { Meta, StoryObj } from '@storybook/react-vite'
import { toolkit } from '../../../content/home'
import { Toolkit } from './Toolkit'

const meta = {
  title: 'Home/Toolkit',
  component: Toolkit,
  args: { groups: toolkit },
  decorators: [
    (Story) => (
      <div style={{ containerType: 'inline-size' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Toolkit>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
