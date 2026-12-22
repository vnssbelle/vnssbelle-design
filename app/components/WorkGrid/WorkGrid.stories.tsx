import type { Meta, StoryObj } from '@storybook/react-vite'
import { workTiles } from '../../../content/home'
import { WorkGrid } from './WorkGrid'

const meta = {
  title: 'Home/WorkGrid',
  component: WorkGrid,
  args: { tiles: workTiles },
  decorators: [
    (Story) => (
      <div style={{ containerType: 'inline-size' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
