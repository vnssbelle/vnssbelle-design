import type { Meta, StoryObj } from '@storybook/react-vite'
import { Container } from './Container'

const meta = {
  title: 'Foundations/Container',
  component: Container,
  args: {
    children:
      'Prose stays narrow so your eye can find the start of the next line. Page is wide enough for grids, side-by-side pictures and tables.',
  },
} satisfies Meta<typeof Container>

export default meta
type Story = StoryObj<typeof meta>

export const Prose: Story = { args: { width: 'prose' } }
export const Page: Story = {}
