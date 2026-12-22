import type { Meta, StoryObj } from '@storybook/react-vite'
import { SiteSidebar } from './SiteSidebar'

const meta = {
  title: 'Site/SiteSidebar',
  component: SiteSidebar,
} satisfies Meta<typeof SiteSidebar>

export default meta
type Story = StoryObj<typeof meta>

/** Make the window narrower than 1024px to see the top bar. */
export const Default: Story = {}
