import type { Meta, StoryObj } from '@storybook/react-vite'
import { Intro } from './Intro'

const meta = { title: 'Site/Intro', component: Intro } satisfies Meta<typeof Intro>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
