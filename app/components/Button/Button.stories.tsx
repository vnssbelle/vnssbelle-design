import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icon } from '../Icon/Icon'
import { Button, ButtonLink } from './Button'

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'See the work' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Quiet: Story = { args: { variant: 'quiet' } }
export const TextOnly: Story = { args: { variant: 'text' } }
export const Disabled: Story = { args: { disabled: true } }
export const WithIcon: Story = {
  args: {
    children: (
      <>
        See the work <Icon name="arrow" />
      </>
    ),
  },
}
export const AsALink: Story = { render: () => <ButtonLink to="/work">See the work</ButtonLink> }
