import type { Meta, StoryObj } from '@storybook/react-vite'
import { Illustration } from './Illustration'

const meta = {
  title: 'Site/Illustration',
  component: Illustration,
  args: { alt: 'A friendly wave' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '26rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Illustration>

export default meta
type Story = StoryObj<typeof meta>

export const Placeholder: Story = {}
export const FollowsTheLook: Story = {
  args: {
    alt: 'Test shapes in the four drawing colours',
    children: (
      <svg viewBox="0 0 400 300">
        <circle cx="140" cy="150" r="80" fill="var(--butter)" stroke="var(--ink)" strokeWidth="6" />
        <rect x="190" y="90" width="130" height="130" rx="24" fill="var(--lilac)" stroke="var(--ink)" strokeWidth="6" />
        <circle cx="255" cy="155" r="24" fill="var(--paper)" stroke="var(--ink)" strokeWidth="6" />
      </svg>
    ),
  },
}
