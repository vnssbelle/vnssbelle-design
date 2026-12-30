import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../Button/Button'
import { JourneyGraphic } from './JourneyGraphic'
import { patterns, type Picture } from './patterns'

const meta = {
  title: 'Journey/JourneyGraphic',
  component: JourneyGraphic,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '16rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof JourneyGraphic>

export default meta
type Story = StoryObj<typeof meta>

export const Code: Story = { args: { picture: 'code' } }
export const Browser: Story = { args: { picture: 'browser' } }
export const Person: Story = { args: { picture: 'person' } }
export const Blocks: Story = { args: { picture: 'blocks' } }

const pictures = Object.keys(patterns) as Picture[]

function Rearranging() {
  const [index, setIndex] = useState(0)
  return (
    <>
      <JourneyGraphic picture={pictures[index]} animated />
      <Button onClick={() => setIndex((index + 1) % pictures.length)}>Next picture</Button>
    </>
  )
}

export const Animated: Story = { args: { picture: 'code' }, render: () => <Rearranging /> }
