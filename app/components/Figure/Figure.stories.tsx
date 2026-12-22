import type { Meta, StoryObj } from '@storybook/react-vite'
import { Illustration } from '../Illustration/Illustration'
import { Figure } from './Figure'

const meta = {
  title: 'Content/Figure',
  component: Figure,
  args: {
    children: <Illustration alt="Before and after" ratio="16 / 9" />,
    caption: 'A caption explains why the picture matters.',
  },
} satisfies Meta<typeof Figure>

export default meta
type Story = StoryObj<typeof meta>

export const WithCaption: Story = {}
export const WithoutCaption: Story = { args: { caption: undefined } }
