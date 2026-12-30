import type { Meta, StoryObj } from '@storybook/react-vite'
import { chapters } from '../../../content/journey'
import { Journey } from './Journey'

const meta = {
  title: 'Journey/Journey',
  component: Journey,
  args: { chapters },
  decorators: [
    (Story) => (
      <div style={{ containerType: 'inline-size' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Journey>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
