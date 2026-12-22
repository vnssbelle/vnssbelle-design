import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlock } from './CodeBlock'

const meta = {
  title: 'Content/CodeBlock',
  component: CodeBlock,
  args: {
    label: 'Button.module.css',
    code: '.primary {\n  background: var(--color-action);\n  color: var(--color-on-action);\n}',
  },
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const LongLines: Story = {
  args: {
    label: 'tokens.css',
    code: '--shadow-raised: 0 1px 2px rgb(59 42 32 / 0.08), 0 8px 24px rgb(59 42 32 / 0.12), 0 16px 48px rgb(59 42 32 / 0.16);',
  },
}
