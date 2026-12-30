import type { Meta, StoryObj } from '@storybook/react-vite'
import { JourneyGraphic } from './JourneyGraphic'

const meta = {
  title: 'Journey/JourneyGraphic',
  component: JourneyGraphic,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '16rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof JourneyGraphic>

export default meta
type Story = StoryObj<typeof meta>

export const Code: Story = { args: { picture: 'code' } }
export const Browser: Story = { args: { picture: 'browser' } }
export const Person: Story = { args: { picture: 'person' } }
export const Blocks: Story = { args: { picture: 'blocks' } }
