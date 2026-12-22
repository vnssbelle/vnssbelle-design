import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stack } from '../Stack/Stack'
import { Icon, type IconName } from './Icon'

const names: IconName[] = [
  'arrow', 'check', 'close', 'contrast', 'copy', 'external', 'info', 'spark', 'warning',
]

const meta = {
  title: 'Foundations/Icon',
  component: Icon,
  args: { name: 'info' },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Labelled: Story = { args: { label: 'Information' } }
export const All: Story = {
  render: () => (
    <Stack as="ul" direction="row" gap={6} style={{ listStyle: 'none', padding: 0 }}>
      {names.map((name) => (
        <li key={name}>
          <Icon name={name} /> {name}
        </li>
      ))}
    </Stack>
  ),
}
