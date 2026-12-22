import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppearanceMenu } from './AppearanceMenu'

const meta = {
  title: 'Site/AppearanceMenu',
  component: AppearanceMenu,
} satisfies Meta<typeof AppearanceMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
