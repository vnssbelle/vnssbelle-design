import type { Meta, StoryObj } from '@storybook/react-vite'
import { Logo } from './Logo'

const meta = {
  title: 'Site/Logo',
  component: Logo,
  decorators: [
    (Story, { parameters }) => (
      <div style={{ height: parameters.logoHeight }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

export const Large: Story = { parameters: { logoHeight: '9rem' } }
export const InTheTopBar: Story = { parameters: { logoHeight: '2.75rem' } }
