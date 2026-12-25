import type { Meta, StoryObj } from '@storybook/react-vite'
import { Illustration } from '../Illustration/Illustration'
import { Card } from './Card'

const meta = {
  title: 'Content/Card',
  component: Card,
  args: {
    title: 'Sample case study',
    summary: 'Placeholder content that shows how a card is put together.',
    tags: ['Placeholder', 'Example'],
    to: '/work/sample-study',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '26rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Pressable: Story = {}
export const Static: Story = { args: { to: undefined } }
export const WithDrawing: Story = { args: { media: <Illustration alt="Case study cover" /> } }
export const Dashed: Story = {
  args: { to: undefined, dashed: true, summary: 'Placeholder. This line says what dashed means.' },
}
