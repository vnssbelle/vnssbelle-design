import type { Preview } from '@storybook/react-vite'
import { useLayoutEffect } from 'react'
import { MemoryRouter } from 'react-router'
import '../app/styles/global.css'
import './preview.css'

export default {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        icon: 'contrast',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
    contrast: {
      description: 'Contrast',
      toolbar: {
        icon: 'accessibility',
        dynamicTitle: true,
        items: [
          { value: 'standard', title: 'Standard contrast' },
          { value: 'high', title: 'High contrast' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'light', contrast: 'standard' },
  decorators: [
    function Look(Story, { globals }) {
      const { theme, contrast } = globals
      // On <html> too, because menus and dialogs render outside the story.
      useLayoutEffect(() => {
        Object.assign(document.documentElement.dataset, { theme, contrast })
      }, [theme, contrast])
      return (
        <MemoryRouter>
          <div className="story-canvas" data-theme={theme} data-contrast={contrast}>
            <Story />
          </div>
        </MemoryRouter>
      )
    },
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    a11y: { test: 'error' },
  },
} satisfies Preview
