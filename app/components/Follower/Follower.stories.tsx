import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from '../Text/Text'
import { Follower } from './Follower'

const meta = {
  title: 'Site/Follower',
  component: Follower,
  render: () => (
    <div data-follow="View project" style={{ paddingBlock: '6rem' }}>
      <Text>Move the mouse here.</Text>
      <Follower />
    </div>
  ),
} satisfies Meta<typeof Follower>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
