import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button'
import { Dialog, DialogClose } from './Dialog'

const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  args: {
    trigger: <Button>Start over</Button>,
    title: 'Start over?',
    description: 'Your answers so far will be cleared.',
    actions: (
      <>
        <DialogClose>
          <Button>Clear answers</Button>
        </DialogClose>
        <DialogClose>
          <Button variant="secondary">Keep going</Button>
        </DialogClose>
      </>
    ),
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Closed: Story = {}
// Kept off the docs page, where it would open on top of everything else.
export const Open: Story = { tags: ['!autodocs'], args: { defaultOpen: true } }
export const WithoutActions: Story = {
  tags: ['!autodocs'],
  args: { defaultOpen: true, actions: undefined },
}
