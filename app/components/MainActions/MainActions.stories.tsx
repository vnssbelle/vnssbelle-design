import type { Meta, StoryObj } from '@storybook/react-vite'
import { MainActions } from './MainActions'

const meta = { title: 'Site/MainActions', component: MainActions } satisfies Meta<typeof MainActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
