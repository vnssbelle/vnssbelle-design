import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContactLinks } from './ContactLinks'

const meta = {
  title: 'Site/ContactLinks',
  component: ContactLinks,
  args: { linkedIn: 'https://www.linkedin.com/in/example', email: 'hello@example.com' },
} satisfies Meta<typeof ContactLinks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const EmailOnly: Story = { args: { linkedIn: '' } }
